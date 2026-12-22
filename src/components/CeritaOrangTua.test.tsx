import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import { bintang, kereta, paus } from '../data/cerita'
import { Pembelian, PilihCerita } from './CeritaOrangTua'

const akses = {
  status: 'siap', idAkun: 'uji', email: 'uji@example.test',
  koleksi: { 3: 'aktif', 4: 'kedaluwarsa' },
} as const

afterEach(() => vi.unstubAllGlobals())

function pembelian() {
  return renderToStaticMarkup(<MemoryRouter><Pembelian akses={akses} /></MemoryRouter>)
}

it('menampilkan pembelian per judul dan hanya membuka cerita yang masih aktif', () => {
  const html = pembelian()
  expect(html).toContain(paus.judul)
  expect(html).toContain('href="/main/paus#ketik"')
  expect(html).toContain(bintang.judul)
  expect(html).toContain('Masa main habis')
  expect(html).not.toContain('href="/main/bintang')
  expect(html).not.toContain('Layangan Merah')
  expect(html).not.toContain('Surat untuk Naga')
  expect(html.replace(/<[^>]+>/g, '')).not.toMatch(/\b(rak|paket|peramban)\b/i)
})

it('langsung melanjutkan misi atau mengulang cerita yang selesai', () => {
  const selesai = ['dengar']
  vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ selesai }) })
  expect(pembelian()).toContain('/main/paus#dayung')
  expect(pembelian()).toContain('Lanjut')
  selesai.push(...paus.aksi.map(a => a.kata))
  expect(pembelian()).toContain('/main/paus#ketik')
  expect(pembelian()).toContain('Main lagi')
})

function pilihan(query = '') {
  return renderToStaticMarkup(<MemoryRouter initialEntries={['/orang-tua?' + query]}>
    <PilihCerita akses={akses} />
  </MemoryRouter>)
}

it('menampilkan checkbox untuk tiap cerita yang belum aktif tanpa otomatis memilih', () => {
  const html = pilihan()
  expect(html.match(/type="checkbox"/g)).toHaveLength(4)
  expect(html).not.toContain('checked=')
  expect(html).not.toContain('Saya orang tua')
  expect(html).not.toContain(paus.judul)
  expect(html).not.toContain('Berburu Kue')
  expect(html.replace(/<[^>]+>/g, '')).not.toMatch(/\b(rak|paket|peramban)\b/i)
})

it('menghitung dan merangkum setiap pilihan sekali saja', () => {
  const html = pilihan('cerita=4&cerita=5&cerita=4&cerita=9')
  expect(html.match(/checked=""/g)).toHaveLength(2)
  expect(html).toContain('2 cerita dipilih')
  expect(html).toContain(bintang.tujuan)
  expect(html).toContain(kereta.tujuan)
  expect(html).toContain('/orang-tua/paket?cerita=4&amp;cerita=5')
})

it('hanya menghitung cerita yang perlu dibeli setelah masuk', () => {
  const html = pilihan('cerita=1&cerita=3&cerita=4')
  expect(html).toContain('href="/main/paus#ketik"')
  expect(html.match(/checked=""/g)).toHaveLength(1)
  expect(html).toContain('1 cerita dipilih')
  expect(html).toContain(bintang.tujuan)
  expect(html).not.toContain(paus.tujuan)
})

it('mendukung tautan satu judul untuk tamu tanpa konfirmasi atau pembayaran', () => {
  const tamu = { status: 'siap', koleksi: {} } as const
  const html = renderToStaticMarkup(<MemoryRouter initialEntries={['/orang-tua?cerita=3']}>
    <PilihCerita akses={tamu} />
    <Pembelian akses={tamu} />
  </MemoryRouter>)
  expect(html.match(/type="checkbox"/g)).toHaveLength(5)
  expect(html).toContain(paus.tujuan)
  expect(html).not.toContain('Saya orang tua')
  expect(html).toContain('/orang-tua/paket?cerita=3')
  expect(html).toContain('Masuk dengan akun Google')
})
