import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import { batuTidur, layangan, paus, bintang, konser } from '../data/cerita'
import Beranda from './Beranda'

afterEach(() => vi.unstubAllGlobals())

function galeri() {
  return renderToStaticMarkup(<MemoryRouter><Beranda /></MemoryRouter>)
}

it('menawarkan lima cerita dengan jenis panduan yang sesuai', () => {
  const kartu = galeri().split('<li ').slice(1)
  expect(kartu).toHaveLength(5)
  for (const [i, cerita] of [batuTidur, layangan, paus, bintang, konser].entries()) {
    const html = kartu[i]
    expect(html).toContain(cerita.judul)
    expect(html).toContain(`href="${cerita.rute}#ketik"`)
    expect(html).toContain(`aria-describedby="panduan-${cerita.nomor}"`)
    expect(html).toContain(cerita === paus || cerita === bintang || cerita === konser ? 'Panduan teks' : 'Panduan suara')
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
