"""Jalankan dengan server dua-profil.mjs baru dan Python Playwright."""
import re
from playwright.sync_api import sync_playwright, expect

URL = 'http://127.0.0.1:4184'


def masuk(page, akun):
    page.get_by_role('button', name='Masuk dengan Google').click()
    page.get_by_text('Akun ' + akun + ' ·').click()


def main(page, kata):
    page.get_by_role('button', name=re.compile('^Lanjut')).first.wait_for()
    while page.get_by_role('button', name=re.compile('^Lanjut')).count():
        page.get_by_role('button', name=re.compile('^Lanjut')).first.click()
    page.locator('.papan-ketik').wait_for()
    page.keyboard.type(kata, delay=70)
    expect(page.locator('.skor')).to_contain_text('1')
    page.get_by_role('button', name='Jeda').click()
    page.get_by_text('Kembali ke beranda').click()


def uji(browser):
    desktop = browser.new_context(viewport={'width': 1366, 'height': 920})
    hp = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
    page = desktop.new_page()
    page.set_default_timeout(6500)
    page.goto(URL, wait_until='networkidle')
    page.get_by_role('button', name='Main gratis').click()
    page.locator('a[href="/main#ketik"]').click()
    main(page, 'dorong')
    page.locator('main').get_by_text('Untuk orang tua', exact=True).click()
    page.get_by_role('link', name='Beri masukan').click()
    expect(page.locator('[name=kategori]')).to_be_focused()
    page.locator('[name=kategori]').select_option('Masalah teknis')
    page.locator('textarea').fill('Uji tampilan cerita.')
    page.get_by_text('Kirim masukan').click()
    expect(page.get_by_role('status')).to_contain_text('Uji kirim berhasil')
    print('Main gratis, bintang, masukan tamu OK')
    page.get_by_role('button', name='Pilih cerita baru').click()
    page.get_by_label('Paus Kecil', exact=True).click()
    expect(page.get_by_label('Paus Kecil', exact=True)).to_be_checked()
    page.get_by_text('Lihat contoh dan harga').click()
    page.get_by_label(re.compile('Tambah kustom nama')).click()
    expect(page.get_by_label(re.compile('Tambah kustom nama'))).to_be_checked()
    masuk(page, '2')
    page.get_by_label(re.compile('Saya orang tua')).click()
    expect(page.get_by_label(re.compile('Saya orang tua'))).to_be_checked()
    page.get_by_text('Lanjut ke kasir uji').click()
    expect(page.locator('.total')).to_contain_text('Rp65.000')
    page.get_by_text('Simulasikan pembayaran berhasil').click()
    page.get_by_text('Pembayaran berhasil', exact=True).wait_for()
    nomor = page.url.split('/')[-1]
    page.get_by_role('link', name='Atur Nama Sapaan').click()
    page.get_by_text('Isi nama contoh').click()
    page.get_by_label(re.compile('Saya wali')).click()
    expect(page.get_by_label(re.compile('Saya wali'))).to_be_checked()
    page.get_by_text('Simulasikan pembuatan sapaan').click()
    page.get_by_text(re.compile('Sapaan sedang dibuat')).wait_for()
    page.get_by_role('link', name='Pembelian saya').click()
    page.get_by_text('Bukti pembayaran').click()
    expect(page.locator('details[open]')).to_contain_text(nomor)
    page.locator('.main-langsung').click()
    main(page, 'dengar')
    expect(page.locator('a[href="/main/paus#dayung"]')).to_be_visible()
    print('Login, pembelian, status, pengaturan nama, bukti dan progres OK')
    baru = hp.new_page()
    baru.set_default_timeout(6500)
    baru.goto(URL, wait_until='networkidle')
    baru.get_by_text(re.compile('Sudah pernah beli')).tap()
    masuk(baru, '4')
    baru.get_by_text('Belum ada transaksi di akun ini.').wait_for()
    expect(baru.locator('.main-langsung')).to_have_count(0)
    baru.get_by_role('button', name='Ganti akun').tap()
    baru.get_by_text('Akun 2 ·').tap()
    baru.get_by_text('Bukti pembayaran').tap()
    expect(baru.locator('details[open]')).to_contain_text(nomor)
    expect(baru.locator('.main-langsung')).to_have_attribute('href', '/main/paus#ketik')
    expect(baru.get_by_role('link', name='Atur Nama Sapaan')).to_be_visible()
    assert [c['name'] for c in hp.cookies()] == ['uji_rak']
    expect(baru.get_by_text('Kustom nama · Siap digunakan')).to_be_visible(timeout=80000)
    baru.get_by_text('Lihat semua di Cerita saya').tap()
    expect(baru.locator('.film li')).to_have_count(1)
    baru.locator('.main-cerita').tap()
    baru.set_viewport_size({'width': 844, 'height': 390})
    expect(baru.locator('.skor')).to_contain_text('0')
    baru.get_by_role('button', name='Putar sapaan nama').tap()
    expect(baru.get_by_role('button', name='Hentikan sapaan')).to_be_visible()
    print('Akun kosong, ganti akun, bukti yang sama, cerita tanpa bintang di profil kedua OK')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        try:
            uji(browser)
        finally:
            browser.close()
