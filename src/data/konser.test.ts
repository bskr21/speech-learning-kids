import { expect, it } from 'vitest'
import { bacaan } from '../lib/bacaan'
import { langkahKetik } from '../lib/ketik'
import { progresCerita } from '../lib/progres'
import { konser, diKonser, diLangit, diTeluk, punyaNaskahSuara } from './cerita'
import { aksiKonser, nadaTetes } from './konser'

it('mengajarkan sembilan kata dan 64 huruf dengan panduan teks', () => {
  expect(konser.aksi).toHaveLength(9)
  expect(aksiKonser.map(a => a.kata).join('')).toHaveLength(64)
  for (const a of aksiKonser) {
    expect(diKonser(a)).toBe(true)
    expect(diTeluk(a) || diLangit(a) || punyaNaskahSuara(a)).toBe(false)
    expect(a.suku.join('')).toBe(a.kata)
    expect(a.pembuka.at(-1)?.teks.toLowerCase()).toContain(a.kata)
    expect(bacaan(a).at(-1)?.teks).toBe(a.kalimat)
    expect(langkahKetik(a, a.kata.length - 1).selesai).toBe(false)
    expect(langkahKetik(a, a.kata.length).selesai).toBe(true)
  }
})

it('memainkan tiga tetes berurutan dan menunggu huruf terakhir untuk tetes pertama', () => {
  function nada(kata: 'tetes' | 'dengarkan') {
    return [...kata].map((_, i) => nadaTetes(kata, i + 1))
  }
  expect(nada('tetes')).toEqual([null, null, null, null, 0])
  expect(nada('dengarkan')).toEqual([null, null, 0, null, null, 1, null, null, 2])
})

it('melanjutkan konser dan hanya menghitung satu bintang per aksi', () => {
  const semua = aksiKonser.map(a => a.kata)
  expect(progresCerita(['tetes', 'tetes'], konser)).toEqual({ jumlah: 1, berikut: aksiKonser[1] })
  expect(progresCerita(semua, konser)).toEqual({ jumlah: 9, berikut: undefined })
})
