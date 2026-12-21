import { expect, it } from 'vitest'
import { bacaan } from '../lib/bacaan'
import { langkahKetik } from '../lib/ketik'
import { progresCerita } from '../lib/progres'
import { diKereta, diTeluk, kereta, punyaNaskahSuara, semuaCerita } from './cerita'
import { aksiKereta } from './kereta'

it('menempatkan kereta di antara Bintang Kecil dan Konser dengan progres terpisah', () => {
  expect(semuaCerita.map(c => c.nomor)).toEqual(semuaCerita.map((_, i) => i+1))
  expect(semuaCerita[4]).toBe(kereta)
  expect(new Set(semuaCerita.map(c => c.penyimpanan)).size).toBe(semuaCerita.length)
  expect(new Set(semuaCerita.map(c => c.rute)).size).toBe(semuaCerita.length)
  expect(semuaCerita.flatMap(c => c.aksi.filter(diKereta))).toEqual(aksiKereta)
})

it('menyelesaikan 60 huruf dari karcis sampai parade, termasuk NY dan NG', () => {
  const kata = aksiKereta.map(a => a.kata)
  expect(kata.join(' ')).toBe('karcis peron peluit periksa bulu keluarkan pasang bunyikan berangkat')
  expect(kata.join('')).toHaveLength(60)
  expect(aksiKereta[7].suku).toEqual(['bu', 'nyi', 'kan'])
  expect(aksiKereta[8].suku).toEqual(['be', 'rang', 'kat'])
  for (const aksi of aksiKereta) {
    expect(aksi.suku.join('')).toBe(aksi.kata)
    expect(aksi.pembuka.at(-1)?.teks.toLowerCase()).toContain(aksi.kata)
    expect(diTeluk(aksi) || punyaNaskahSuara(aksi)).toBe(false)
    expect(bacaan(aksi).at(-1)?.teks).toBe(aksi.kalimat)
    expect(langkahKetik(aksi, aksi.kata.length - 1).selesai).toBe(false)
    expect(langkahKetik(aksi, aksi.kata.length).selesai).toBe(true)
  }
  expect(progresCerita(['karcis', 'karcis'], kereta)).toEqual({ jumlah: 1, berikut: aksiKereta[1] })
  expect(progresCerita(kata, kereta)).toEqual({ jumlah: 9, berikut: undefined })
})

it('memberi waktu untuk Kiko dan Bubu bereaksi sebelum mengajak pemain memeriksa peluit', () => {
  const peluit = bacaan(aksiKereta[2])
  expect(peluit.slice(0, 2).map(b => b.tokoh)).toEqual(['Kiko', 'Bubu'])
  expect(peluit[0].teks).toContain('?')
  expect(peluit[2].kotak?.join('')).toBe('peluit')
  expect(peluit.map(b => b.teks).join(' ')).not.toMatch(/bulu/i)
  expect(aksiKereta[3].pembuka.at(-1)?.teks).toContain('kaca pembesar')
  expect(aksiKereta[4].pembuka[0].teks).toContain('bulu')
})
