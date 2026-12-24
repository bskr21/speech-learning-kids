"""Uji build tamu dengan Playwright. Gunakan URL produksi untuk memeriksa rute Vercel."""
import re
import sys
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

URL = sys.argv[1].rstrip('/')
BUKTI = Path(sys.argv[2]) if len(sys.argv) > 2 else None
HP = {'width': 390, 'height': 844}
LANDSCAPE = {'width': 844, 'height': 390}
DESKTOP = {'width': 1366, 'height': 900}
CERITA = [('/main', 'dorong', 'Berburu Kue'), ('/main/layangan', 'cari', 'Layangan Merah')]


def cek(page):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.url
    expect(page.locator('body')).not_to_contain_text(re.compile(
        r'akun contoh|simulasi|kasir|status pesanan|bukti pembayaran|versi keluarga|ganti akun', re.I))


def buka(page, rute, selector):
    for navigasi in [lambda: page.goto(URL + rute), page.reload]:
        response = navigasi()
        assert response.status in [200, 304], (rute, response.status)
        page.locator(selector).first.wait_for()
        cek(page)


def main(page, kata, sentuh, jumlah):
    lanjut = page.get_by_role('button', name=re.compile('^Lanjut'))
    lanjut.wait_for()
    while lanjut.count():
        lanjut.click()
    page.locator('.papan-ketik').wait_for()
    if sentuh:
        for huruf in kata:
            page.get_by_role('button', name=re.compile('^' + huruf + '$', re.I)).tap()
    else:
        page.keyboard.type(kata, delay=45)
    expect(page.locator('.skor')).to_contain_text(str(jumlah))


def uji(browser, hp, bukti):
    profil = 'hp' if hp else 'desktop'
    ukuran = HP if hp else DESKTOP
    page = browser.new_page(viewport=ukuran, has_touch=hp,
                            record_video_dir=str(bukti) if bukti and not hp else None)
    page.set_default_timeout(9000)
    masalah = []
    page.on('pageerror', lambda e: masalah.append(str(e)))
    page.on('request', lambda r: masalah.append(r.url) if '/api/' in r.url else None)

    def foto(nama):
        if bukti:
            page.screenshot(path=bukti / f'{profil}-{nama}.png', full_page=True)

    buka(page, '/', '.film')
    page.wait_for_load_state('networkidle')
    expect(page.locator('.film li')).to_have_count(7)
    expect(page.locator('a.terkunci')).to_have_count(5)
    foto('beranda')
    page.get_by_role('button', name='Cerita saya').click()
    expect(page.locator('.film li')).to_have_count(0)
    expect(page.locator('.kabar-rak')).to_contain_text('Belum ada cerita')
    page.get_by_role('button', name='Main gratis').click()
    expect(page.locator('.film li')).to_have_count(2)
    for rute, kata, judul in CERITA:
        page.locator(f'.film a[href="{rute}#ketik"]').click()
        if hp:
            page.get_by_text('Putar layar untuk bermain').wait_for()
            page.set_viewport_size(LANDSCAPE)
        expect(page.locator('.baris-atas h1')).to_contain_text(judul)
        main(page, kata, hp, 1)
        cek(page)
        page.get_by_role('button', name='Jeda', exact=True).click()
        page.get_by_role('dialog').get_by_role('button', name='Peta misi').click()
        expect(page.locator('.cerita-peta h2:focus')).to_have_text(judul)
        expect(page.locator('.kata-peta a')).to_have_count(18)
        expect(page.locator('.segmen-peta h3')).to_have_count(6)
        expect(page.locator('.peta-misi')).not_to_contain_text(re.compile('Rp|beli|harga', re.I))
        page.get_by_role('link', name='Kembali ke beranda').click()
        page.set_viewport_size(ukuran)
        expect(page.locator('.film')).to_contain_text('Lanjut')
    buka(page, '/main', '.peta-misi')
    expect(page.locator('.tanda-tuntas')).to_have_count(2)
    foto('peta')
    page.set_viewport_size(LANDSCAPE if hp else DESKTOP)
    buka(page, '/main/layangan#jalan', '.baris-atas')
    main(page, 'jalan', hp, 2)
    if not hp:
        buka(page, '/main', '.peta-misi')
        misi = page.locator('.kata-peta a').evaluate_all(
            "links => links.map(a => [a.getAttribute('href'), a.firstChild.textContent.toLowerCase()])")
        progres = {'/main': 1, '/main/layangan': 2}
        for href, kata in misi:
            if kata in ('dorong', 'cari', 'jalan'):
                continue
            page.locator(f'.kata-peta a[href="{href}"]').click()
            cerita = href.split('#')[0]
            progres[cerita] += 1
            main(page, kata, False, progres[cerita])
            page.get_by_role('button', name='Peta misi', exact=True).click()
        page.reload()
        expect(page.locator('.tanda-tuntas')).to_have_count(18)
        print('18/18 misi selesai dan tersimpan')
    page.set_viewport_size(ukuran)
    buka(page, '/orang-tua', '.akun')
    expect(page.locator('.akun')).to_contain_text('Login Google belum tersedia')
    foto('orang-tua')
    page.get_by_role('link', name='Beri masukan').click()
    expect(page.locator('#masukan')).to_be_focused()
    expect(page.locator('body')).to_contain_text('Pengiriman masukan belum tersedia')
    expect(page.locator('form')).to_have_count(0)
    page.get_by_role('button', name='Pilih cerita baru').click()
    paus = page.get_by_label('Paus Kecil', exact=True)
    paus.click()
    expect(paus).to_be_checked()
    page.get_by_role('link', name='Lihat contoh dan harga').click()
    expect(page.locator('.total')).to_contain_text('Rp15.000')
    page.get_by_label('Tambah kustom nama', exact=False).click()
    expect(page.locator('.total')).to_contain_text('Rp65.000')
    buka(page, '/orang-tua/paket?cerita=3&audio=1', '.total')
    expect(page.locator('.total')).to_contain_text('Rp65.000')
    expect(page.get_by_role('button', name='Pembayaran segera tersedia')).to_be_disabled()
    expect(page.locator('.pilihan-beli')).to_have_count(5)
    expect(page.locator('body')).to_contain_text('Pembuatan sapaan belum tersedia')
    foto('katalog')
    page.get_by_role('link', name='Untuk orang tua', exact=True).last.click()
    page.get_by_role('link', name='Pembelian saya', exact=True).click()
    expect(page.locator('body')).to_contain_text('Riwayat dan pemulihan pembelian belum tersedia')
    buka(page, '/orang-tua/pembelian?bukti=uji-1&status=berhasil', '.akun')
    foto('riwayat')
    for nomor, slug in enumerate(['paus', 'bintang', 'kereta', 'konser', 'naga'], 3):
        page.goto(URL + '/main/' + slug + '?status=berhasil#ketik')
        expect(page).to_have_url(URL + '/orang-tua?cerita=' + str(nomor))
        expect(page.locator('.permainan')).to_have_count(0)
    assert not masalah, masalah
    page.close()
    print(profil, 'OK — dua cerita, peta, progres, masukan, katalog, riwayat, lima akses ditolak')


def rute_vercel(request):
    for path in ['/orang-tua/kasir-uji/uji-1', '/orang-tua/kasir', '/orang-tua/pesanan/uji-1?status=berhasil',
                 '/api/uji?aksi=kasir', '/api/pesanan/uji-1', '/uji-lokal/', '/tools/simulasi/api/uji.ts']:
        res = request.get(URL + path, max_redirects=0)
        print('GET', path, res.status)
        assert res.status == 404
    for path in ['/api/uji?aksi=pesan', '/api/pesanan', '/api/checkout', '/api/transaksi']:
        res = request.post(URL + path, data={}, max_redirects=0)
        print('POST', path, res.status)
        assert res.status in [404, 405]


with sync_playwright() as pw:
    if URL == 'https://speech-learning-kids.vercel.app':
        rute_vercel(pw.request.new_context())
    for engine in ['chrome', 'webkit']:
        print(engine)
        browser = pw.chromium.launch(channel='chrome') if engine == 'chrome' else pw.webkit.launch()
        try:
            for hp in [False, True]:
                uji(browser, hp, BUKTI if engine == 'chrome' else None)
        finally:
            browser.close()
