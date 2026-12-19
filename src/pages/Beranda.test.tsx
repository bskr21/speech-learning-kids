import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import { semuaCerita, paus, bintang } from '../data/cerita'
import Beranda from './Beranda'

afterEach(() => vi.unstubAllGlobals())

function galeri() {
  return renderToStaticMarkup(<MemoryRouter><Beranda /></MemoryRouter>)
}

it('menawarkan tujuh cerita dengan jenis panduan yang sesuai', () => {
  const kartu = galeri().split('<li ').slice(1)
  expect(kartu).toHaveLength(7)
  for (const [i, cerita] of semuaCerita.entries()) {
    const html = kartu[i]
    expect(html).toContain(cerita.judul)
    expect(html).toContain(`href="${cerita.rute}#ketik"`)
    expect(html).toContain(`aria-describedby="panduan-${cerita.nomor}"`)
    expect(html).toContain(i >= 2 ? 'Panduan teks' : 'Panduan suara')
  }
})

it('melanjutkan Paus Kecil dan mengulang Bintang Kecil secara terpisah', () => {
  const progres = new Map([
    [paus.penyimpanan, ['dengar']],
    [bintang.penyimpanan, bintang.aksi.map(a => a.kata)],
  ])
  vi.stubGlobal('localStorage', { getItem: (key: string) => JSON.stringify({ selesai: progres.get(key) }) })
  const html = galeri()
  expect(html).toContain('href="/main/paus#dayung"')
  expect(html).toContain('Lanjut')
  expect(html).toContain('href="/main/bintang#ketik"')
  expect(html).toContain('Main lagi')
})
