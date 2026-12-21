import { expect, it } from 'vitest'
import { semuaCerita } from '../data/cerita'
import { bisaMain, tamu, type Akses } from './akses'

function boleh(akses: Akses) {
  return semuaCerita.filter(c => bisaMain(c, akses)).map(c => c.judul)
}

it('hanya mengizinkan dua permainan gratis tanpa hak yang terkonfirmasi', () => {
  const gratis = ['Berburu Kue', 'Layangan Merah']
  expect(boleh(tamu)).toEqual(gratis)
  expect(boleh({ status: 'memuat' })).toEqual(gratis)
  expect(boleh({ status: 'gagal' })).toEqual(gratis)
  expect(boleh({ status: 'siap', koleksi: { 1: 'kedaluwarsa', 3: 'kedaluwarsa' } })).toEqual(gratis)
})

it('membatasi peta dan rute sesuai hak aktif per cerita', () => {
  expect(boleh({ status: 'siap', koleksi: { 3: 'aktif', 4: 'kedaluwarsa', 7: 'aktif' } }))
    .toEqual(['Berburu Kue', 'Layangan Merah', 'Paus Kecil', 'Surat untuk Naga'])
})
