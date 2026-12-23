import { afterEach, expect, it, vi } from 'vitest'
import { aksi } from '../data/aksi'
import { bacaProgres, progresCerita, tuntaskan } from './progres'

afterEach(() => vi.unstubAllGlobals())

it('melanjutkan dari aksi pertama yang belum tuntas meski peta dimainkan acak', () => {
  expect(progresCerita(['bola', 'dorong', 'menyeberang', 'dorong'])).toEqual({ jumlah: 2, berikut: aksi[1] })
})

it('menjaga progres lama tanpa menghitung bintang dari latihan lain atau aksi berulang', () => {
  let data = JSON.stringify({ selesai: ['bola', 'dorong'], bintang: 19 })
  vi.stubGlobal('localStorage', { getItem: () => data, setItem: (_: string, isi: string) => { data = isi } })
  aksi.reduce((p, a) => tuntaskan(p, a.kata), bacaProgres())
  expect(progresCerita(bacaProgres())).toEqual({ jumlah: 9, berikut: undefined })
  expect(bacaProgres()).toContain('bola')
  expect(JSON.parse(data).bintang).toBe(27)
})

it('bisa bermain tanpa penyimpanan', () => {
  expect(progresCerita(tuntaskan(bacaProgres(), 'dorong')).jumlah).toBe(1)
})

it('memisahkan bintang tamu dan tiap akun tanpa menimpa data lama', () => {
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', { getItem: (key: string) => data.get(key), setItem: (key: string, isi: string) => data.set(key, isi) })
  tuntaskan([], 'dorong')
  tuntaskan([], 'lompat', undefined, 'satu')
  expect(bacaProgres()).toEqual(['dorong'])
  expect(bacaProgres(undefined, 'satu')).toEqual(['lompat'])
  expect(bacaProgres(undefined, 'dua')).toEqual([])
})
