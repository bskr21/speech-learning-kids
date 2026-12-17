import { afterEach, expect, it, vi } from 'vitest'
import { bacaan } from '../lib/bacaan'
import { langkahKetik } from '../lib/ketik'
import { bacaProgres, progresCerita, tuntaskan } from '../lib/progres'
import { batuTidur, layangan } from './cerita'
import { aksiLayangan } from './layangan'
import { klip } from './suara'

afterEach(() => vi.unstubAllGlobals())

it('memainkan sembilan aksi dengan panjang kata yang tidak menurun', () => {
  expect(aksiLayangan.map(a => a.kata)).toEqual([
    'cari', 'lari', 'intip', 'dekat', 'jalan', 'lepas', 'simpul', 'bentang', 'terbangkan',
  ])
  let panjang = 0
  for (const aksi of aksiLayangan) {
    expect(aksi.kata.length).toBeGreaterThanOrEqual(panjang)
    panjang = aksi.kata.length
    for (const [i, h] of [...aksi.kata].entries()) {
      expect(langkahKetik(aksi, i)).toMatchObject({ target: h, selesai: false, progres: i / panjang })
    }
    expect(langkahKetik(aksi, panjang)).toMatchObject({ selesai: true, progres: 1 })
  }
})

it('memiliki panduan, ejaan, suku kata dan kalimat untuk semua aksi', () => {
  for (const aksi of aksiLayangan) {
    const urutan = bacaan(aksi)
    expect(aksi.suku.join('')).toBe(aksi.kata)
    expect(urutan.filter(b => b.kotak && b.indeks !== undefined).map(b => b.nama))
      .toEqual([...aksi.kata, ...aksi.suku])
    expect(urutan).toContainEqual({ nama: aksi.contoh, teks: aksi.kalimat })
    for (const nama of [...aksi.pembuka, aksi.instruksi, ...urutan.map(b => b.nama)]) {
      expect(klip[nama][1]).toBeGreaterThan(0)
    }
  }
  expect(bacaan(aksiLayangan[8]).at(-1)?.nama).toBe('akhirLayang')
})

it('memisahkan kata LARI, bintang, dan aksi lanjutan antarcerita', () => {
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', { getItem: data.get.bind(data), setItem: data.set.bind(data) })
  tuntaskan([], 'lari', batuTidur)
  expect(bacaProgres(layangan)).toEqual([])
  const awal = tuntaskan([], 'cari', layangan)
  expect(progresCerita(awal, layangan)).toEqual({ jumlah: 1, berikut: aksiLayangan[1] })
  aksiLayangan.reduce((p, a) => tuntaskan(p, a.kata, layangan), awal)
  expect(progresCerita(bacaProgres(layangan), layangan)).toEqual({ jumlah: 9, berikut: undefined })
  expect(bacaProgres(batuTidur)).toEqual(['lari'])
  expect(bacaan(aksiLayangan[1]).at(-1)?.teks).toContain('benang')
  expect(bacaan(batuTidur.aksi[7]).at(-1)?.teks).toContain('bendera')
})
