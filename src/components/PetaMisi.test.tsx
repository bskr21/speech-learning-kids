import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import { batuTidur, semuaCerita } from '../data/cerita'
import { useAkses } from '../lib/AksesProvider'
import { tamu, type Akses } from '../lib/akses'
import { PengaturanProvider } from '../lib/settings'
import PetaMisi from './PetaMisi'

vi.mock('../lib/AksesProvider', () => ({ useAkses: vi.fn() }))
afterEach(() => vi.unstubAllGlobals())

function peta(akses: Akses, selesai: string[] = []) {
  vi.mocked(useAkses).mockReturnValue({ akses, cobaLagi: vi.fn(), segarkan: vi.fn(), kedaluwarsa: false })
  return renderToStaticMarkup(<MemoryRouter><PengaturanProvider>
    <PetaMisi aktif={batuTidur} selesai={selesai} alat={null} />
  </PengaturanProvider></MemoryRouter>)
}

it('menampilkan kedua cerita gratis tanpa tab dan tanpa menawarkan judul terkunci', () => {
  const html = peta(tamu)
  expect(html).toContain('mengulang bagian cerita')
  expect(html.match(/class="cerita-peta kartu"/g)).toHaveLength(2)
  expect(html).toContain('Berburu Kue')
  expect(html).toContain('Layangan Merah')
  expect(html).not.toMatch(/role="tab|Paus Kecil|Rp15|orang-tua/)
  expect(html).toContain('href="/main#menyeberang"')
  expect(html).toContain('JEMBATAN')
})

it('menghubungkan 63 misi dengan sampul dan bagian masing-masing', () => {
  const koleksi = Object.fromEntries(semuaCerita.map(c => [c.nomor, 'aktif' as const]))
  const html = peta({ status: 'siap', idAkun: 'uji', koleksi })
  const baris = html.split('<section class="cerita-peta kartu"').slice(1)
  expect(baris).toHaveLength(7)
  for (const [i, cerita] of semuaCerita.entries()) {
    const bagian = baris[i]
    expect(bagian).toContain(cerita.judul)
    expect(bagian).toContain(cerita.tujuan)
    expect(bagian).toContain('class="sampul-peta"')
    for (const nama of cerita.wilayah) expect(bagian).toContain(nama)
    for (const { kata } of cerita.aksi) expect(bagian).toContain('href="' + cerita.rute + '#' + kata + '"')
  }
})

it('menjaga progres per cerita dan akun serta menyembunyikan judul kedaluwarsa', () => {
  vi.stubGlobal('localStorage', { getItem: (key: string) =>
    key === 'pk:progres:paus:akun:uji' ? JSON.stringify({ selesai: ['dengar', 'dayung'] }) : null })
  const koleksi = { 3: 'aktif', 4: 'kedaluwarsa' } as const
  const html = peta({ status: 'siap', idAkun: 'uji', koleksi }, ['dorong'])
  expect(html).not.toContain('Bintang Kecil')
  expect(html.match(/class="tanda-tuntas"/g)).toHaveLength(3)
  expect(html).toContain('2/9 misi')
  expect(peta({ status: 'siap', idAkun: 'lain', koleksi })).not.toContain('tanda-tuntas')
})
