import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'
import { useAkses } from '../lib/AksesProvider'
import type { HakKeluarga } from '../lib/akses'
import OrangTua from './OrangTua'
import Paket from './Paket'

vi.mock('../lib/AksesProvider', () => ({ useAkses: vi.fn() }))
vi.mock('../lib/audioNama', () => ({ layananAudio: true, klipNama: '/contoh.mp3' }))

function akun(hak: Partial<HakKeluarga>) {
  vi.mocked(useAkses).mockReturnValue({
    akses: { status: 'siap', koleksi: {}, ...hak }, cobaLagi: vi.fn(), segarkan: vi.fn(), kedaluwarsa: false,
  })
}
beforeEach(() => akun({}))

function halaman(url: string) {
  return renderToStaticMarkup(<MemoryRouter initialEntries={[url]}>
    {url.startsWith('/orang-tua/paket') ? <Paket /> : <OrangTua />}
  </MemoryRouter>)
}

it('memisahkan tombol dengar gratis dari checkbox kustom nama', () => {
  const html = halaman('/orang-tua/paket')
  expect(html).toContain('Putar contoh Tanpa nama')
  expect(html).toContain('Putar contoh Kenzra dan Ken')
  expect(html).toContain('Nama sapaan kustom')
  expect(html).toContain('Pembuatan sapaan belum tersedia')
  expect(html).toMatch(/<button[^>]+disabled[^>]*>Pembayaran segera tersedia<\/button>/)
  expect(html).not.toMatch(/Simulasi|Kasir|12 bulan|Masuk dengan Google/i)
  expect(html).toContain('Tambah kustom nama')
  expect(html).toContain('Rp0')
  expect(html).not.toMatch(/Dengarkan gratis|Memutar contoh|pengembalian dana|ElevenLabs|audio nama|<form|checked=/i)
})

it('mengarahkan akun tanpa kustom nama ke pilihan tanpa membeli otomatis', () => {
  expect(halaman('/orang-tua')).toContain('href="/orang-tua/paket#audio"')
  akun({ idAkun: 'uji', hakNama: 'aktif' })
  const html = halaman('/orang-tua?cerita=3')
  expect(html).toContain('href="/orang-tua/paket?cerita=3#audio"')
  expect(html).toContain('Ubah nama di layar saja')
})

it('meminta dua nama hanya di Atur Nama Sapaan sesudah pembelian', () => {
  akun({ idAkun: 'uji', audio: 'baru', hakNama: 'aktif' })
  const beli = halaman('/orang-tua/paket?audio=1')
  expect(beli).not.toMatch(/<form|Tambah kustom nama/)
  expect(beli).toContain('href="/orang-tua?bagian=nama#atur-nama"')
  const nama = halaman('/orang-tua?bagian=nama')
  expect(nama).toContain('Atur Nama Sapaan')
  expect(nama).toContain('Nama lengkap')
  expect(nama).toContain('Nama panggilan')
  expect(nama).not.toContain('ElevenLabs')
})

it.each([['diproses', 'Sapaan sedang dibuat'], ['siap', 'Sapaan siap']] as const)(
  'menampilkan status %s di area orang tua tanpa formulir baru', (audio, teks) => {
    akun({ idAkun: 'uji', audio })
    const html = halaman('/orang-tua?bagian=nama')
    expect(html).toContain(teks)
    expect(html).not.toContain('placeholder="Contoh, Kenzra"')
  },
)

it.each([true, false])('menawarkan pengelolaan saat sapaan siap, digunakan %s', digunakan => {
  akun({ idAkun: 'uji', audio: 'siap', sapaan: { id: 'contoh', digunakan } })
  const html = halaman('/orang-tua?bagian=nama')
  expect(html).toContain(digunakan ? 'Jangan gunakan nama' : 'Gunakan nama lagi')
  expect(html).toContain('Hapus nama kustom')
  expect(html).toContain('Rp50.000 lagi')
  expect(html).toContain('Ya, hapus permanen')
  expect(halaman('/orang-tua/paket?audio=1')).not.toContain('Tambah kustom nama')
})
