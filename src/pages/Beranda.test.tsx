import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import { batuTidur, layangan, paus, bintang } from '../data/cerita'
import Beranda from './Beranda'

afterEach(() => vi.unstubAllGlobals())

function galeri() {
  return renderToStaticMarkup(<MemoryRouter><Beranda /></MemoryRouter>)
}

it('menawarkan empat cerita dengan jenis panduan yang sesuai', () => {
  const kartu = galeri().split('<li ').slice(1)
  expect(kartu).toHaveLength(4)
  for (const cerita of [batuTidur, layangan, paus, bintang]) {
    const html = kartu[cerita.nomor - 1]
    expect(html).toContain(cerita.judul)
    expect(html).toContain(`href="${cerita.rute}#ketik"`)
    expect(html).toContain(`aria-describedby="panduan-${cerita.nomor}"`)
    expect(html).toContain(cerita === paus || cerita === bintang ? 'Panduan teks' : 'Panduan suara')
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
