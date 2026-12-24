"""Uji audio web dan HTML keluarga dengan Playwright setelah kedua build selesai."""
from pathlib import Path
import re
import sys
from playwright.sync_api import expect, sync_playwright

KELUARGA = (Path(__file__).resolve().parents[2] / 'uji-lokal/eja-kata.html').as_uri()
UKUR = """
window.rekam = [];
window.akhir = 0;
const stop = OscillatorNode.prototype.stop;
OscillatorNode.prototype.stop = function(t) {
    akhir = Math.max(akhir, t || 0);
    return stop.call(this, t);
};
const mulai = AudioBufferSourceNode.prototype.start;
AudioBufferSourceNode.prototype.start = function(t, offset, durasi) {
    if (durasi) rekam.push({
        offset, durasi, laju: this.playbackRate.value,
        jarak: Math.max(t, this.context.currentTime) - akhir
    });
    return mulai.apply(this, arguments);
};
"""


def buka_papan(page):
    page.locator('.ucapan').wait_for()
    for _ in range(10):
        if page.locator('.papan-ketik').count():
            break
        page.locator('.jalur-cerita button').last.click()
    page.locator('.ejaan:not(.bacaan)').wait_for()


def cek_efek(page):
    for rute, kata in [('kereta', 'bunyikan'), ('kereta', 'berangkat'), ('kereta', 'bulu'),
                       ('konser', 'tetes'), ('paus', 'nyanyi'), ('konser', 'tampung')]:
        page.goto('about:blank')
        page.goto(f'{KELUARGA}#/main/{rute}#{kata}', wait_until='networkidle')
        buka_papan(page)
        assert page.locator('.ejaan').text_content().lower() == kata
        page.evaluate('rekam = []; akhir = 0')
        koreksi = kata == 'tampung'
        page.keyboard.type('tx' if koreksi else kata, delay=18)
        # HTML keluarga melarang eval di wait_for_function.
        for _ in range(90):
            if page.evaluate('rekam.length'):
                break
            page.wait_for_timeout(65)
        klip = page.evaluate('rekam[0]')
        assert page.evaluate('akhir > 0') and klip and klip['laju'] == 1, kata
        assert klip['jarak'] >= .049, (kata, klip)
        if not koreksi:
            expect(page.locator('.bacaan')).to_be_visible(timeout=5000)
        print(kata, round(klip['jarak'] * 1000), 'ms', flush=True)


def cek_naga(page):
    # Gunakan indeks hasil kemas agar perubahan batas klip ikut diuji.
    sumber = (Path(__file__).resolve().parents[2] / 'src/data/suara.ts').read_text()
    indeks = {k: (int(a), int(b)) for k, a, b in
              re.findall(r'^  (\w+): \[(\d+), (\d+)\]', sumber, re.M)}

    def cek(nama):
        for _ in range(50):
            if page.evaluate('rekam.length'):
                break
            page.wait_for_timeout(50)
        klip = page.evaluate('rekam.shift()')
        assert klip and klip['laju'] == 1, (nama, klip)
        assert (round(1000 * klip['offset']), round(1000 * klip['durasi'])) == indeks[nama], (nama, klip)

    for kata, dialog in [
        ('amplop', ['amplopBasah', 'perangko', None]), ('keringkan', [None, 'keringkanDulu']),
        ('cocokkan', [None, 'cocokkanCap']), ('teropong', [None, 'intipGua']),
        ('penunjuk', [None, 'papanGua']), ('jembatan', ['lewatJembatan', None]),
        ('ketuklah', [None, 'pintuKecil']), ('serahkan', [None, 'suratNaga']),
        ('rayakan', [None, 'ulangTahun']),
    ]:
        page.goto('about:blank')
        page.goto(f'{KELUARGA}#/main/naga#{kata}', wait_until='networkidle')
        for nama in dialog:
            ulang = page.get_by_role('button', name='Ulangi suara')
            if nama:
                cek(nama)
                if nama == 'perangko':
                    ulang.click()
                    cek(nama)
            else:
                expect(ulang).to_have_count(0)
            page.locator('.jalur-cerita button').last.click()
        expect(page.locator('.papan-ketik')).to_be_visible()
        if kata == 'jembatan':
            cek('menyeberang')
    page.keyboard.type('rayakan')
    page.locator('.perayaan').wait_for(timeout=40000)
    page.evaluate('rekam = []')
    expect(page.locator('#selamat')).to_contain_text('Kejutan!', timeout=10000)
    cek('kejutan')
    print('Dialog sembilan misi Naga, ulang, instruksi jembatan dan kejutan lulus', flush=True)


def cek_gratis(page, url):
    for judul, rute, kata in [('Berburu Kue', '/main', 'dorong'),
                              ('Layangan Merah', '/main/layangan', 'cari')]:
        page.goto(url + '/gratis', wait_until='networkidle')
        expect(page.get_by_role('button', name='Main gratis')).to_have_attribute('aria-pressed', 'true')
        expect(page.locator('.film h2')).to_have_text(['Berburu Kue', 'Layangan Merah'])
        expect(page.locator('.panduan-cerita')).to_have_text(['Panduan suara', 'Panduan suara'])
        page.locator('.main-cerita', has_text=judul).click()
        expect(page).to_have_url(url + rute + '#ketik')
        page.wait_for_function('rekam.some(k => k.laju === 1 && k.offset === 0)')
        buka_papan(page)
        expect(page.locator('.ejaan')).to_have_text(kata.upper())
    print('Kedua cerita gratis terbuka dengan suara tanpa login', flush=True)


def cek_web(page, url):
    page.goto(url + '/main/layangan', wait_until='networkidle')
    expect(page.locator('.peta-misi')).to_be_visible()
    link = page.locator('.sampul-peta a[href="/main/layangan#ketik"]')
    link.click()
    page.wait_for_function('rekam.length > 0')
    page.set_viewport_size({'width': 390, 'height': 844})
    expect(page.locator('.putar-layar')).to_be_visible()
    page.set_viewport_size({'width': 844, 'height': 390})
    page.wait_for_function('rekam.length > 1')
    bisu = page.get_by_role('button', name='Suara permainan')
    bisu.click()
    expect(bisu).to_have_attribute('aria-pressed', 'false')
    expect(page.locator('[aria-label^="Putar sapaan"]')).to_have_count(0)
    bisu.click()
    page.get_by_role('button', name='Ulangi suara').click()
    page.get_by_role('button', name='Jeda', exact=True).click()
    page.keyboard.press('Escape')
    buka_papan(page)
    page.keyboard.type('xcari', delay=20)
    expect(page.locator('.skor')).to_contain_text('1')
    expect(page.locator('.bacaan')).to_be_visible(timeout=10000)
    assert page.evaluate('rekam.every(x => x.laju === 1)')
    print('Peta, rotasi, bisu, ulang, jeda, ketik cepat dan ejaan lulus', flush=True)

    page.route('**/assets/panduan-*.mp3', lambda route: route.fulfill(status=503))
    page.goto(url + '/main#ketik', wait_until='networkidle')
    expect(page.locator('.gagal-suara')).to_be_visible()
    buka_papan(page)
    page.keyboard.type('dorong', delay=20)
    expect(page.locator('.bacaan')).to_be_visible(timeout=7000)
    page.unroute('**/assets/panduan-*.mp3')
    expect(page.locator('.ucapan.dialog')).to_be_visible(timeout=22000)
    expect(page.locator('.gagal-suara')).to_have_count(0)
    page.wait_for_function('rekam.length > 0')
    print('HTTP 503, ejaan visual, dan pemulihan pada misi berikut lulus', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        for mesin in ['chrome', 'webkit']:
            browser = pw.chromium.launch(channel='chrome') if mesin == 'chrome' else pw.webkit.launch()
            try:
                page = browser.new_page(viewport={'width': 1024, 'height': 600})
                page.set_default_timeout(10000)
                page.add_init_script(UKUR)
                errors = []
                page.on('pageerror', lambda err: errors.append(str(err)))
                print(mesin, flush=True)
                cek_gratis(page, sys.argv[1].rstrip('/'))
                cek_web(page, sys.argv[1].rstrip('/'))
                cek_efek(page)
                cek_naga(page)
                assert not errors, errors
            finally:
                browser.close()
