import { afterEach, expect, it, vi } from 'vitest'
import { batuTidur, layangan, paus, semuaCerita } from '../data/cerita'
import { dialog } from '../data/aksi'
import { dialogLayangan } from '../data/layangan'
import naskah from '../../tools/audio/naskah.json'
import { klip } from '../data/suara'
import { bacaan } from './bacaan'
import { bisaMain, ceritaBerikut, tamu, type Akses } from './akses'
import { namaLokal } from './nama'
import { ruteLanjut } from './progres'

afterEach(() => vi.unstubAllGlobals())

it('menjaga teks umum dan memastikan setiap bagian dari 18 misi gratis memiliki suara', () => {
  expect(JSON.stringify([semuaCerita, dialog, dialogLayangan])).not.toMatch(/\bken(zra)?\b/i)
  for (const cerita of [batuTidur, layangan]) {
    for (const aksi of cerita.aksi) {
      const bagian = bacaan(aksi)
      expect(bagian.every(b => b.nama && klip[b.nama])).toBe(true)
      expect(bagian.map(b => b.teks).join(' ')).not.toMatch(/\bken(zra)?\b/i)
    }
  }
})

it('perayaan melompati hak kedaluwarsa dan melanjutkan misi yang belum tuntas', () => {
  expect(ceritaBerikut(semuaCerita, batuTidur, tamu)).toBe(layangan)
  expect(ceritaBerikut(semuaCerita, layangan, tamu)).toBe(batuTidur)
  expect(ceritaBerikut(semuaCerita, layangan, { status: 'siap', koleksi: { 3: 'aktif' } })).toBe(paus)
  expect(ceritaBerikut(semuaCerita, layangan, { status: 'siap', koleksi: { 3: 'kedaluwarsa' } })).toBe(batuTidur)
  expect(ruteLanjut(layangan, { jumlah: 1, berikut: layangan.aksi[1] })).toBe('/main/layangan#lari')
  expect(ruteLanjut(layangan, { jumlah: 9, berikut: undefined })).toBe('/main/layangan#ketik')
})

const keluarga: Akses = { status: 'siap', koleksi: {}, idAkun: 'a', hakNama: 'aktif' }

it('memisahkan hak nama per akun dari hak judul', () => {
  const getItem = vi.fn((key: string) => key === 'pk:nama:a' ? ' Awan ' : null)
  vi.stubGlobal('localStorage', { getItem })
  expect(namaLokal(tamu)).toBeUndefined()
  expect(namaLokal({ ...keluarga, hakNama: 'kedaluwarsa' })).toBeUndefined()
  expect(namaLokal({ ...keluarga, hakNama: undefined, koleksi: { 3: 'aktif' } })).toBeUndefined()
  expect(getItem).not.toHaveBeenCalled()
  expect(namaLokal(keluarga)).toBe('Awan')
  expect(namaLokal({ ...keluarga, idAkun: 'b' })).toBeUndefined()
  expect(bisaMain(paus, keluarga)).toBe(false)
})

it('kembali ke sapaan umum jika nama tidak layak tampil atau penyimpanan diblokir', () => {
  for (const nama of [' ', 'a'.repeat(17), '<b>', 'A\u202eB']) {
    vi.stubGlobal('localStorage', { getItem: () => nama })
    expect(namaLokal(keluarga)).toBeUndefined()
  }
  vi.stubGlobal('localStorage', { getItem: () => { throw new Error() } })
  expect(namaLokal(keluarga)).toBeUndefined()
})

it('mencocokkan naskah rekaman dengan indeks dan teks dialog', () => {
  const suara = { ...naskah.panduan, ...naskah.layangan }
  expect(Object.keys(suara)).toEqual(Object.keys(klip))
  expect(suara).toMatchObject({ ...dialog, ...dialogLayangan })
  expect(JSON.stringify(suara)).not.toMatch(/\bken(zra)?\b/i)
  for (const cerita of [batuTidur, layangan]) {
    for (const aksi of cerita.aksi) {
      for (const bagian of bacaan(aksi)) {
        if (bagian.nama && bagian.indeks === undefined) expect(suara[bagian.nama]).toBe(bagian.teks)
      }
    }
  }
})
