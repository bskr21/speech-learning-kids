import { expect, it } from 'vitest'
import { aksi } from '../data/aksi'
import { Panduan, huruf } from './panduan'
import { bacaan } from './bacaan'
import { perintah } from './ketik'

it('mengacak lima koreksi dan sepuluh pujian tanpa mengulang di batas putaran', () => {
  const panduan = new Panduan()
  const koreksi = []
  const pujian = []
  for (let i = 0; i < 100; i++) {
    const salah = panduan.ketik('z', 's', 'a')
    const benar = panduan.ketik('l', 'l', 'o')
    expect(salah.audio).toEqual([expect.any(String), 'z', expect.any(String), 's'])
    expect(benar.audio).toEqual(['l', expect.any(String), 'o'])
    expect(salah.teks(h => h.toUpperCase())).toMatch(/huruf Z.*huruf S/)
    expect(benar.teks(h => h.toUpperCase())).toMatch(/^L.*huruf O/)
    expect(salah.audio[0]).not.toBe(koreksi.at(-1))
    expect(benar.audio[1]).not.toBe(pujian.at(-1))
    koreksi.push(salah.audio[0])
    pujian.push(benar.audio[1])
    salah.mulai?.()
    benar.mulai?.()
    if (koreksi.length % 5 === 0) expect(new Set(koreksi.slice(-5)).size).toBe(5)
    if (pujian.length % 10 === 0) expect(new Set(pujian.slice(-10)).size).toBe(10)
  }
})

it('melewati variasi yang baru terdengar walau pesan lain dibatalkan saat mengetik cepat', () => {
  const panduan = new Panduan()
  const pertama = panduan.ketik('t', 't', 'i')
  pertama.mulai?.()
  for (let i = 0; i < 40; i++) {
    expect(panduan.ketik('i', 'i', 'u').audio[1]).not.toBe(pertama.audio[1])
  }
})

it('membaca jawaban dan mengarahkan ke huruf yang tepat untuk semua kata', () => {
  const panduan = new Panduan()
  for (const gerak of aksi) {
    const kata = perintah(gerak)
    for (const [i, h] of [...kata].filter(huruf).entries()) {
      const lanjut = kata[i + 1]
      expect(panduan.ketik(h, h, lanjut).audio).toEqual(lanjut ? [h, expect.any(String), lanjut] : [h])
    }
  }
})

it('mengeja kata yang diketik, membacakan suku kata lalu memberi contoh kalimat', () => {
  const suku = ['do-rong', 'lom-pat', 'jem-ba-tan', 'ber-jin-jit', 'ti-up', 'pu-tar', 'na-ik', 'la-ri', 'me-na-ri']
  aksi.forEach((gerak, i) => {
    const kata = perintah(gerak)
    const urutan = bacaan(gerak)
    expect(urutan[0]).toMatchObject({ nama: 'ikutiAku', teks: 'Berhasil! Ayo ikuti aku mengeja!' })
    const bagian = urutan.filter(b => b.indeks !== undefined)
    expect(bagian.map(b => b.nama)).toEqual([...kata, ...suku[i].split('-')])
    for (const b of bagian) expect(b.kotak?.[b.indeks!]).toBe(b.nama)
    expect(urutan[bagian.length + 1].teks.toLowerCase()).toContain(kata)
  })
})
