"""Regresi BLSS-371. Jalankan server Vite --mode simulasi --port 4371 lebih dulu."""

import re
import sys
from playwright.sync_api import expect, sync_playwright

URL = 'http://127.0.0.1:4371'
HP = {'width': 390, 'height': 844}
MENDATAR = {'width': 844, 'height': 390}
DESKTOP = {'width': 1366, 'height': 900}


def cek(page):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.url
    assert not re.search(
        r'\b(rak|peramban|paket|audio nama|heygen|elevenlabs)\b',
        page.locator('body').aria_snapshot().replace('/orang-tua/paket', ''),
        re.I,
    ), page.url


def tombol(page, teks):
    return page.get_by_role('button', name=teks, exact=True)


def tautan(page, teks):
    return page.get_by_role('link', name=teks, exact=True)


def pilih_akun(page, nomor, ganti=False):
    tombol(page, 'Ganti akun' if ganti else 'Masuk dengan Google').click()
    page.get_by_text(f'Akun {nomor} ·').click()
    page.get_by_text('Akun aktif', exact=True).wait_for()


def misi(page, kata, sentuh=False):
    lanjut = page.get_by_role('button', name=re.compile('^Lanjut'))
    lanjut.wait_for()
    while lanjut.count():
        lanjut.click()
    page.locator('.papan-ketik').wait_for()
    if sentuh:
        for huruf in kata:
            page.get_by_role('button', name=re.compile('^' + huruf + '$', re.I)).tap()
    else:
        page.keyboard.type(kata, delay=65)
    expect(page.locator('.skor')).to_contain_text('1')


def gratis(page):
    for rute, kata, berikut in [('/main', 'dorong', 'lompat'), ('/main/layangan', 'cari', 'lari')]:
        tombol(page, 'Main gratis').tap()
        expect(page.locator('.film li')).to_have_count(2)
        page.locator(f'a[href="{rute}#ketik"]').tap()
        page.get_by_text('Putar layar untuk bermain').wait_for()
        page.set_viewport_size(MENDATAR)
        misi(page, kata, sentuh=True)
        cek(page)
        tombol(page, 'Peta misi').tap()
        peta = page.locator('.peta-misi')
        expect(peta.locator('.cerita-peta')).to_have_count(2)
        expect(peta.locator('.kata-peta a')).to_have_count(18)
        expect(peta.locator('h2:focus')).to_have_count(1)
        baris = peta.locator('.cerita-peta').filter(has=page.locator(f'a[href="{rute}#{kata}"]'))
        expect(baris.locator('.sampul-peta')).to_contain_text('1/9')
        expect(peta).not_to_contain_text(re.compile('Rp|beli|harga', re.I))
        baris.locator(f'.kata-peta a[href="{rute}#{kata}"]').tap()
        misi(page, kata)
        tombol(page, 'Jeda').tap()
        page.get_by_role('dialog').get_by_role('button', name='Peta misi').tap()
        expect(baris.locator('h2')).to_be_focused()
        expect(baris.locator('.tanda-tuntas')).to_have_count(1)
        tautan(page, 'Kembali ke beranda').tap()
        expect(tautan(page, 'Peta misi')).to_have_attribute('href', rute)
        page.locator(f'.film a[href="{rute}#{berikut}"]').tap()
        expect(page.locator('.skor')).to_contain_text('1')
        tombol(page, 'Jeda').tap()
        page.keyboard.press('Escape')
        tombol(page, 'Jeda').tap()
        tautan(page, 'Kembali ke beranda').tap()
        page.set_viewport_size(HP)
    print('Dua cerita gratis, sentuhan, rotasi, peta, lanjut dan jeda OK')


def belanja(page):
    page.locator('a[href="/orang-tua?cerita=3"]').tap()
    expect(tombol(page, 'Pilih cerita baru')).to_be_focused()
    expect(page.get_by_label('Paus Kecil', exact=True)).to_be_checked()
    tautan(page, 'Beri masukan').focus()
    page.keyboard.press('Enter')
    expect(page.locator('[name=kategori]')).to_be_focused()
    expect(page.locator('[name=kategori]')).to_be_in_viewport()
    cek(page)
    tautan(page, 'Atur Nama Sapaan').tap()
    expect(page.locator('#audio')).to_be_focused()
    expect(page.locator('.total')).to_contain_text('Rp15.000')
    tombol(page, 'Putar contoh Kenzra dan Ken').tap()
    expect(page.locator('.total')).to_contain_text('Rp15.000')
    page.get_by_label(re.compile('Tambah kustom nama')).tap()
    page.get_by_label(re.compile('Bintang Kecil')).tap()
    expect(page.locator('.total')).to_contain_text('Rp80.000')
    page.go_back()
    expect(page.locator('#pilih input:checked')).to_have_count(2)
    tautan(page, 'Lihat contoh dan harga').tap()
    expect(page.locator('.total')).to_contain_text('Rp80.000')
    tombol(page, 'Masuk dengan Google').tap()
    tombol(page, 'Batal').tap()
    page.get_by_text('Login dibatalkan.').wait_for()
    pilih_akun(page, 2)
    page.reload()
    expect(page.locator('.total')).to_contain_text('Rp80.000')
    cek(page)
    page.get_by_label(re.compile('Saya orang tua')).tap()
    tombol(page, 'Lanjut ke kasir uji').tap()
    page.get_by_text('Notifikasi terlambat', exact=False).wait_for()
    nomor = page.url.split('/')[-1]
    page.go_back()
    expect(page.locator('.total')).to_contain_text('Rp80.000')
    expect(tombol(page, 'Lanjut ke kasir uji')).to_be_disabled()
    page.get_by_label(re.compile('Saya orang tua')).tap()
    tombol(page, 'Lanjut ke kasir uji').tap()
    page.get_by_text('Notifikasi terlambat', exact=False).tap()
    page.get_by_text('Menunggu pembayaran', exact=True).wait_for()
    assert page.url.endswith('/' + nomor)
    expect(page.locator('.main-langsung')).to_have_count(0)
    page.reload()
    page.get_by_text('Menunggu pembayaran', exact=True).wait_for()
    cek(page)
    expect(page.locator('.main-langsung')).to_have_count(2, timeout=24000)
    print('Pilihan, batal login, muat ulang, order sama dan notifikasi terlambat OK')
    return nomor


def pulihkan(page, nomor):
    page.set_viewport_size(DESKTOP)
    page.locator('.main-langsung').first.click()
    misi(page, 'dengar')
    page.go_back()
    expect(page.locator('.main-langsung').first).to_have_attribute('href', '/main/paus#dayung')
    tautan(page, 'Bukti pembayaran').click()
    expect(page.locator('details[open]')).to_contain_text(nomor)
    expect(page.locator('details[open] summary')).to_be_focused()
    cek(page)
    tautan(page, 'Minta bantuan').click()
    expect(page.locator('[name=kategori]')).to_be_focused()
    expect(page.locator('[name=kategori]')).to_be_in_viewport()
    tautan(page, 'Status pesanan terakhir').click()
    expect(page.locator('.main-langsung').first).to_contain_text('Lanjut')
    tautan(page, 'Kembali ke beranda').click()
    page.get_by_text(re.compile('Sudah pernah beli')).click()
    page.get_by_text('Bukti pembayaran').click()
    expect(page.locator('details[open]')).to_contain_text(nomor)
    tombol(page, 'Coba saat sesi habis').click()
    page.get_by_text('Sesi habis. Silakan masuk kembali.').wait_for()
    pilih_akun(page, 3)
    expect(page.locator('.main-langsung')).to_have_attribute('href', '/main/paus#ketik')
    page.goto(URL + '/orang-tua/pesanan/' + nomor)
    page.get_by_text(re.compile('Pesanan tidak tersedia')).wait_for()
    expect(page.locator('main')).not_to_contain_text(nomor)
    pilih_akun(page, 2, ganti=True)
    expect(page.locator('.main-langsung').first).to_contain_text('Lanjut')
    print('Main, lanjut, bukti, fokus, sesi habis dan isolasi akun OK')


def pesanan_dan_sapaan(page):
    page.goto(URL + '/orang-tua?bagian=paket&cerita=4', wait_until='networkidle')
    expect(page.get_by_label('Bintang Kecil', exact=True)).to_be_checked()
    pilih_akun(page, 2)
    tautan(page, 'Lihat contoh dan harga').click()
    for pilihan, hasil in [
        ('Batalkan pesanan uji (gagal)', 'Pembayaran gagal'),
        ('Kedaluwarsa', 'Pesanan kedaluwarsa'),
        ('Dana dikembalikan', 'Dana dikembalikan'),
    ]:
        expect(page.locator('.total')).to_contain_text('Rp15.000')
        page.get_by_label(re.compile('Saya orang tua')).click()
        tombol(page, 'Lanjut ke kasir uji').click()
        tombol(page, pilihan).click()
        page.get_by_role('heading', name=hasil).wait_for()
        expect(page.locator('.main-langsung')).to_have_count(0)
        cek(page)
        if pilihan != 'Dana dikembalikan':
            tautan(page, 'Pilih cerita baru').click()
    tautan(page, 'Pembelian saya').click()
    expect(page.locator('summary')).to_have_count(3)
    page.locator('summary').last.click()
    tautan(page, 'Cek status').click()
    page.get_by_role('heading', name='Pembayaran gagal').wait_for()
    print('URL lama, batal, gagal, kedaluwarsa, dana dikembalikan dan status lama OK')
    page.goto(URL + '/orang-tua?pulihkan=1')
    tombol(page, 'Ganti akun').click()
    tombol(page, 'Masa main habis').click()
    page.locator('.daftar-beli').get_by_text(re.compile('Masa main habis')).first.wait_for()
    expect(page.locator('.main-langsung')).to_have_count(0)
    pilih_akun(page, 5, True)
    expect(page.locator('.main-langsung')).to_have_count(2)
    tautan(page, 'Atur Nama Sapaan').click()
    tombol(page, 'Jangan gunakan nama').click()
    tombol(page, 'Gunakan nama lagi').wait_for()
    for aktif in [False, True]:
        for cerita in ['paus', 'bintang']:
            page.goto(URL + '/main/' + cerita)
            baris = page.locator('.cerita-peta').filter(has=page.locator(f'a[href^="/main/{cerita}#"]'))
            tombol(baris, 'Putar sapaan nama' if aktif else 'Putar sapaan tanpa nama').wait_for()
            cek(page)
        page.goto(URL + '/orang-tua?bagian=nama#atur-nama')
        if not aktif:
            tombol(page, 'Gunakan nama lagi').click()
            tombol(page, 'Jangan gunakan nama').wait_for()
    tombol(page, 'Hapus nama kustom').click()
    expect(page.get_by_role('dialog')).to_contain_text('Rp50.000')
    tombol(page, 'Batal').click()
    tombol(page, 'Hapus nama kustom').click()
    tombol(page, 'Ya, hapus permanen').click()
    page.get_by_text(re.compile('Nama kustom dan rekaman sudah dihapus')).wait_for()
    expect(page.locator('.total')).to_contain_text('Rp0')
    expect(page.locator('.main-langsung')).to_have_count(2)
    print('Masa main habis, dua judul, jeda sapaan, aktif gratis, batal dan hapus OK')
    page.goto(URL + '/orang-tua')
    pilih_akun(page, 1, True)

    def gagal(route):
        resp = route.fetch()
        route.fulfill(response=resp, json={**resp.json(), 'audio': 'gagal'})

    page.route('**/api/uji?aksi=sesi', gagal)
    page.goto(URL + '/orang-tua?bagian=nama')
    page.get_by_text(re.compile('Sapaan belum berhasil')).wait_for()
    page.unroute('**/api/uji?aksi=sesi', gagal)
    tombol(page, 'Isi nama contoh').click()
    page.get_by_label(re.compile('Saya wali')).click()
    tombol(page, 'Simulasikan pembuatan sapaan').click()
    page.get_by_text(re.compile('Sapaan sedang dibuat')).wait_for()
    print('Respons gagal tiruan dan coba lagi tanpa bayar OK')
    page.set_viewport_size({'width': 640, 'height': 360})
    page.goto(URL + '/main#menari')
    misi(page, 'menari')
    pesta = page.get_by_role('button', name=re.compile('^Pesta'))
    if pesta.count():
        pesta.click()
    page.locator('.pilihan-pesta').wait_for()
    cek(page)
    expect(tautan(page, 'Kembali ke beranda')).to_be_in_viewport(ratio=0.99)
    tautan(page, 'Kembali ke beranda').click()
    print('Perayaan OK')


def uji(browser):
    page = browser.new_page(viewport=HP, has_touch=True)
    page.set_default_timeout(7000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(URL, wait_until='networkidle')
    cek(page)
    gratis(page)
    nomor = belanja(page)
    pulihkan(page, nomor)
    page.set_viewport_size({'width': 320, 'height': 650})
    page.context.clear_cookies()
    pesanan_dan_sapaan(page)
    assert not errors, errors


if __name__ == '__main__':
    with sync_playwright() as pw:
        for engine in sys.argv[1:] or ['chrome', 'webkit']:
            print(engine)
            browser = pw.chromium.launch(channel='chrome') if engine == 'chrome' else pw.webkit.launch()
            try:
                uji(browser)
            finally:
                browser.close()
