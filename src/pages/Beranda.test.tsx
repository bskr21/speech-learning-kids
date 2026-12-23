import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import { semuaCerita, paus, bintang } from '../data/cerita'
import { tamu, type Akses } from '../lib/akses'
import { Rak } from './Beranda'

afterEach(() => vi.unstubAllGlobals())

function galeri(akses: Akses = tamu) {
  return renderToStaticMarkup(<MemoryRouter><Rak akses={akses} cobaLagi={vi.fn()} /></MemoryRouter>)
}

it('menampilkan tujuh sampul berurutan dengan jenis panduan yang sesuai', () => {
  const kartu = galeri().split('<li ').slice(1)
  expect(kartu).toHaveLength(7)
  for (const [i, cerita] of semuaCerita.entries()) {
    const html = kartu[i]
    expect(html).toContain(cerita.judul)
    expect(html).toContain('<svg viewBox="0 0 260 280"')
    expect(html).toContain(`aria-describedby="panduan-${cerita.nomor} akses-${cerita.nomor}"`)
    expect(html).toContain('Panduan teks')
    expect(html).not.toContain('Panduan suara')
    if (i < 2) {
      expect(html).toContain('Gratis')
      expect(html).toContain(`href="${cerita.rute}#ketik"`)
    } else {
      expect(html).toContain('Terkunci')
      expect(html).toContain(`href="/orang-tua?cerita=${cerita.nomor}"`)
      expect(html).not.toContain(`href="${cerita.rute}`)
    }
  }
})

it('menyediakan jalur keluarga dan pemulihan tanpa tautan ke kasir', () => {
  const html = galeri()
  expect(html).toContain('href="/orang-tua"')
  expect(html).toContain('href="/orang-tua/pembelian"')
  expect(html).not.toContain('href="/orang-tua/paket')
  expect(html).not.toContain('Ken!')
})

it('melanjutkan Paus Kecil dan mengulang Bintang Kecil hanya dengan hak masing-masing', () => {
  const progres = new Map([
    [paus.penyimpanan, ['dengar']],
    [bintang.penyimpanan, bintang.aksi.map(a => a.kata)],
  ])
  vi.stubGlobal('localStorage', { getItem: (key: string) => JSON.stringify({ selesai: progres.get(key) }) })
  const html = galeri({ status: 'siap', koleksi: { 3: 'aktif', 4: 'aktif' } })
  expect(html).toContain('href="/main/paus#dayung"')
  expect(html).toContain('Lanjut')
  expect(html).toContain('href="/main/bintang#ketik"')
  expect(html).toContain('Main lagi')
  expect(html.match(/Milikmu/g)).toHaveLength(2)

  const habis = galeri({ status: 'siap', koleksi: { 3: 'kedaluwarsa', 4: 'aktif' } })
  expect(habis).toContain('Berakhir')
  expect(habis).toContain('1/9 misi')
  expect(habis).not.toContain('href="/main/paus')
  expect(habis).toContain('href="/main/bintang#ketik"')
  expect(galeri()).not.toContain('href="/main/bintang')
})

it.each(['memuat', 'gagal'] as const)('tetap bisa bermain gratis saat %s', status => {
  const html = galeri({ status })
  expect(html.match(/href="\/main/g)).toHaveLength(2)
  expect(html).toContain('href="/main#ketik"')
  expect(html).toContain('href="/main/layangan#ketik"')
  expect(html.includes('Coba lagi')).toBe(status === 'gagal')
})
