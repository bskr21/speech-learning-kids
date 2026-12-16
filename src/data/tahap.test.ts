import { describe, expect, it } from 'vitest'
import { DAFTAR_KATA } from './kata'
import { berikutnya, raihBintang, sisa, tahap } from './tahap'

describe('Pesta Lentera', () => {
  it('membagi semua kata tanpa pengulangan dan memberi contoh ucapan', () => {
    expect(tahap).toHaveLength(6)
    const daftar = tahap.flatMap(bab => bab.kata)
    expect(daftar).toEqual(DAFTAR_KATA)
    expect(new Set(daftar.map(k => k.kata)).size).toBe(30)
    for (const bab of tahap) {
      expect(bab.kata).toHaveLength(5)
      for (const k of bab.kata) {
        expect(k.level).toBe(bab.level)
        expect(k.kalimat.toLowerCase()).toContain(k.kata)
      }
    }
  })

  it('mengakui progres lama dan mengarahkan pemain ke kata yang belum selesai', () => {
    const lama = { selesai: ['topi', 'roti', 'bola', 'kaki', 'buku'], bintang: 12 }
    expect(sisa(tahap[0], lama).map(k => k.kata)).toEqual(['mata'])
    expect(berikutnya(lama)).toBe(tahap[0])
    const baru = raihBintang(lama, 'mata')
    expect(baru.bintang).toBe(13)
    expect(berikutnya(baru)).toBe(tahap[1])
    expect(lama.selesai).toHaveLength(5)
  })

  it('menghitung bintang saat bermain ulang tanpa menggandakan koleksi', () => {
    const progres = { selesai: ['mata'], bintang: 1 }
    expect(raihBintang(progres, 'mata')).toEqual({ selesai: ['mata'], bintang: 2 })
  })

  it('menunda pesta sampai kata yang dilewati berhasil dijawab', () => {
    const selesai = DAFTAR_KATA.filter(k => k.kata !== 'susu').map(k => k.kata)
    const progres = { selesai, bintang: 37 }
    expect(berikutnya(progres)).toBe(tahap[3])
    expect(berikutnya(raihBintang(progres, 'susu'))).toBeUndefined()
  })
})
