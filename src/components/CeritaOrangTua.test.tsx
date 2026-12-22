import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import { bintang, paus } from '../data/cerita'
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
  expect(html).not.toMatch(/\b(rak|paket|peramban)\b/i)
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

it('menawarkan satu judul sekali pilih dan mengecualikan cerita gratis serta yang masih aktif', () => {
  const html = renderToStaticMarkup(<MemoryRouter><PilihCerita akses={akses} cerita={bintang} /></MemoryRouter>)
  expect(html.match(/type="radio"/g)).toHaveLength(4)
  expect(html.match(/checked=""/g)).toHaveLength(1)
  expect(html).toContain(bintang.tujuan)
  expect(html).not.toContain(paus.judul)
  expect(html).not.toContain('Berburu Kue')
  expect(html).not.toMatch(/\b(rak|paket|peramban)\b/i)
})

it('tamu bisa melihat pilihan tanpa konfirmasi atau pembelian', () => {
  const tamu = { status: 'siap', koleksi: {} } as const
  const html = renderToStaticMarkup(<MemoryRouter>
    <PilihCerita akses={tamu} cerita={paus} />
    <Pembelian akses={tamu} />
  </MemoryRouter>)
  expect(html.match(/type="radio"/g)).toHaveLength(5)
  expect(html).not.toContain('type="checkbox"')
  expect(html).not.toContain('href=')
  expect(html).toContain('Masuk dengan akun Google')
})
