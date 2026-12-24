"""Uji adaptor web dengan API tiruan. Perlu Python Playwright, Chrome dan ffmpeg."""
import asyncio
import subprocess
import time
from pathlib import Path
from playwright.async_api import async_playwright, expect

URL = 'http://127.0.0.1:4298'
CONTOH = Path(__file__).resolve().parents[2] / 'src/assets/sapaan-kustom.mp3'


def potong(awal, durasi):
    return subprocess.check_output([
        'ffmpeg', '-v', 'error', '-i', str(CONTOH), '-ss', str(awal), '-t', str(durasi),
        '-f', 'wav', 'pipe:1',
    ])


async def uji(browser):
    # “Hai, Kenzra!” dan “Mau ikut, Ken?” dari dua bagian rekaman yang sama.
    berkas = {'a': potong(0, 1.15), 'b': potong(4.59, 1.09)}
    akun, kondisi = 'a', 'ready'
    permintaan, unduhan, kesalahan = [], [], []
    page = await browser.new_page(viewport={'width': 1280, 'height': 800})
    page.on('pageerror', lambda error: kesalahan.append(str(error)))
    await page.add_init_script("""
        window.putaran = [];
        const asli = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function(waktu, mulai, ...args) {
            // Klip misi memakai durasi eksplisit. Hitung hanya pemutar sapaan.
            if (!args.length) putaran.push([this.buffer.duration, mulai]);
            this.playbackRate.value = 4;
            return asli.call(this, waktu, mulai, ...args);
        };
    """)

    async def sesi(route):
        await route.fulfill(json=dict(
            idAkun=akun, email=akun+'@example.test', koleksi={'3': 'aktif'},
            berlakuHingga=int(time.time()*1000)+600000, audio='siap',
            sapaan={'id': 's-'+akun, 'digunakan': True},
        ))

    async def greeting(route):
        req = route.request
        permintaan.append([req.method, req.post_data_json])
        hasil = dict(status=kondisi, idAkun=akun, idSapaan='s-'+akun, audio_url='/klip/'+akun)
        if kondisi == 'gangguan':
            return await route.fulfill(status=503)
        if kondisi == 'lambat':
            hasil['status'] = 'ready'
            await asyncio.sleep(1.9)
        await route.fulfill(json=hasil)

    async def ambil(route):
        kunci = route.request.url.split('/')[-1]
        unduhan.append(kunci)
        await route.fulfill(content_type='audio/wav', body=berkas[kunci])

    await page.route('**/api/sesi', sesi)
    await page.route('**/greeting', greeting)
    await page.route('**/klip/*', ambil)
    await page.route('**/api/audio-nama*', lambda route: kesalahan.append('Permintaan pembuatan') or route.abort())
    await page.goto(URL + '/main#ketik', wait_until='networkidle')
    await page.get_by_role('button', name='Putar sapaan tanpa nama').click()
    await page.wait_for_function('putaran.length === 1')
    assert not permintaan and not unduhan
    terakhir = None
    for akun, kondisi in [('a', 'ready'), ('a', 'ready'), ('b', 'ready'),
                          ('b', 'pending'), ('b', 'gangguan'), ('b', 'lambat')]:
        if terakhir is None:
            await page.goto(URL + '/main/paus#ketik', wait_until='networkidle')
        elif akun != terakhir:
            # Mengganti sesi dari tab lain. Aplikasi memeriksa akun saat fokus kembali.
            async with page.expect_response('**/api/sesi'):
                await page.evaluate("window.dispatchEvent(new Event('focus'))")
            await page.wait_for_load_state('networkidle')
        terakhir = akun
        await page.evaluate('putaran.length = 0')
        tombol = page.get_by_role('button', name='Putar sapaan nama')
        await tombol.click()
        await page.wait_for_function('putaran.length >= 2', timeout=6500)
        if len(permintaan) == 1:
            await expect(page.locator('.ucapan')).to_contain_text('Kabutnya tebal', timeout=900)
            await expect(page.get_by_role('button', name='Hentikan sapaan')).to_be_visible()
        await expect(tombol).to_be_visible()
        bunyi = await page.evaluate('putaran')
        assert permintaan[-1] == ['POST', {'idAkun': akun, 'idSapaan': 's-'+akun}]
        assert len(bunyi) == 2 and bunyi[0][1] == 0 and bunyi[1][1] == 3.88, bunyi
        durasi = {'a': 1.15, 'b': 1.09}[akun] if kondisi == 'ready' else 3.45
        assert abs(bunyi[0][0] - durasi) < .025, bunyi
        print(akun, kondisi, bunyi)
    assert len(permintaan) == 6 and unduhan == ['a', 'a', 'b'] and not kesalahan
    await page.close()


async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(channel='chrome')
        try:
            await uji(browser)
        finally:
            await browser.close()


if __name__ == '__main__':
    asyncio.run(main())
