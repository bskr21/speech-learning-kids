import { afterEach, expect, it, vi } from 'vitest'
import { batuTidur, layangan, paus, semuaCerita } from '../data/cerita'
import { dialog } from '../data/aksi'
import { dialogLayangan } from '../data/layangan'
import naskah from '../../tools/audio/naskah.json'
import { klip } from '../data/suara'
import { bacaan, instruksiBersama, rekamanSuku } from './bacaan'
import { bisaMain, ceritaBerikut, tamu, type Akses } from './akses'
import { namaLokal, sapaAwal } from './nama'
import { ruteLanjut } from './progres'

afterEach(() => vi.unstubAllGlobals())

it('menjaga teks umum dan memastikan setiap bagian dari 18 misi gratis memiliki naskah untuk rekaman mendatang', () => {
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
  const suara = { ...naskah.panduan, ...naskah.layangan, ...naskah.naga }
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

it('mempertahankan sapaan tamu dan menyapa sekali di awal setiap cerita', () => {
  for (const cerita of semuaCerita) {
    const pembuka = cerita.aksi[0].pembuka[0]
    const teks = typeof pembuka === 'object' ? pembuka.teks : dialog.sapa
    expect(sapaAwal(teks)).toBe(teks)
    const sapa = sapaAwal(teks, 'Awan')
    expect(sapa).toMatch(/^Hai, Awan! /)
    expect(sapa.match(/Hai/g)).toHaveLength(1)
  }
})

it('menyediakan profil keluarga hanya di build lokal terpisah', async () => {
  try {
    vi.stubEnv('MODE', 'keluarga')
    vi.resetModules()
    const { keluarga, pujianAkhir } = await import('../simulasi/keluarga')
    expect(keluarga?.nama).toBe('Kenzra')
    expect(pujianAkhir).toBe('Hebat, Ken!')
    const akses: Akses = { status: 'siap', ...await keluarga!.muat() }
    expect(semuaCerita.every(c => bisaMain(c, akses))).toBe(true)
    for (const mode of ['production', 'simulasi']) {
      vi.stubEnv('MODE', mode)
      vi.resetModules()
      const web = await import('../simulasi/keluarga')
      expect(web.keluarga).toBeUndefined()
      expect(web.pujianAkhir).toBe('Hebat!')
    }
  } finally {
    vi.unstubAllEnvs()
    vi.resetModules()
  }
})

it('menyediakan suara tiap huruf di semua misi, termasuk sesudah reaksi peluit', () => {
  for (const cerita of semuaCerita) {
    for (const aksi of cerita.aksi) {
      const ejaan = bacaan(aksi).filter(b => b.indeks !== undefined && !b.sukuKata)
      expect(ejaan.map(b => b.nama).join('')).toBe(aksi.kata === 'menyeberang' ? 'jembatan' : aksi.kata)
      expect(ejaan.every(b => b.nama && klip[b.nama][1] > 0)).toBe(true)
    }
  }
})

it('menjaga antrean rekaman sesuai dialog dan ejaan cerita 3–7', async () => {
  const { default: antrean } = await import('../../tools/audio/antrean.json')
  const semua = Object.values(antrean).flat()
  expect(new Set(semua).size).toBe(semua.length)
  const tertunda = new Set(semua)
  for (const cerita of semuaCerita.slice(2)) {
    for (const aksi of cerita.aksi) {
      if (!('kalimat' in aksi)) throw new Error('Kalimat hilang')
      for (const baris of [...aksi.pembuka, ...('reaksi' in aksi ? aksi.reaksi : [])]) {
        if (typeof baris === 'string' || baris.teks === dialog.sapa) continue
        if ('suara' in baris && typeof baris.suara === 'string') {
          expect(naskah.naga).toHaveProperty(baris.suara, baris.teks)
          expect(tertunda.has(baris.teks)).toBe(false)
        } else expect(tertunda.has(baris.teks)).toBe(true)
      }
      const perintah = instruksiBersama(aksi.kata)
      const teks = 'Ketik ' + aksi.kata + '!'
      expect(tertunda.has(teks)).toBe(!perintah)
      if (perintah) expect(naskah.panduan[perintah].toLowerCase()).toContain(teks.toLowerCase())
      expect(tertunda.has(aksi.kalimat)).toBe(true)
      for (const suku of aksi.suku) {
        expect(antrean.suku.includes(suku)).toBe(!rekamanSuku(suku))
      }
      const bersuara = bacaan(aksi).filter(b => b.sukuKata && b.nama).map(b => b.nama)
      expect(bersuara).toEqual(aksi.suku.every(s => rekamanSuku(s)) ? aksi.suku : [])
    }
  }
})
