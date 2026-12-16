import type { Aksi } from '../data/aksi'
import { klip, type Klip } from '../data/suara'
import { perintah } from './ketik'

const contoh = {
  dorong: [['do', 'rong'], 'contohDorong', 'Kita dorong batunya bersama!'],
  lompat: [['lom', 'pat'], 'contohLompat', 'Kiko dan Bubu lompat melewati balok!'],
  menyeberang: [['jem', 'ba', 'tan'], 'contohJembatan', 'Kita menyeberangi sungai lewat jembatan.'],
  berjinjit: [['ber', 'jin', 'jit'], 'contohBerjinjit', 'Kiko dan Bubu berjinjit agar kucing tetap tidur.'],
  tiup: [['ti', 'up'], 'contohTiup', 'Kita tiup kincir sampai berputar!'],
  putar: [['pu', 'tar'], 'contohPutar', 'Kita putar roda untuk membuka kunci lift.'],
  naik: [['na', 'ik'], 'contohNaik', 'Kiko dan Bubu naik lift ke puncak.'],
  lari: [['la', 'ri'], 'contohLari', 'Kita lari menuju bendera merah!'],
  menari: [['me', 'na', 'ri'], 'contohMenari', 'Kiko dan Bubu menari di pesta kue!'],
} as const satisfies Record<Aksi['kata'], [Klip[], Klip, string]>

export function huruf(h: string): h is Klip {
  return h.length === 1 && h in klip
}

export function panduan(tekan: string, target: string, berikut: string, posisi: number): Klip[] {
  if (!huruf(tekan) || !huruf(target)) return []
  if (tekan !== target) return ['ituHuruf', tekan, 'ayoCari', target]
  if (!huruf(berikut)) return [tekan]
  return [tekan, posisi % 2 ? 'betul' : 'mantap', berikut]
}

export interface Bagian {
  nama: Klip
  teks: string
  kotak?: readonly string[]
  indeks?: number
}

export function bacaan(gerak: Aksi): Bagian[] {
  const [suku, kalimat, teks] = contoh[gerak.kata]
  const abjad = [...perintah(gerak)].filter(huruf)
  const bagian: Bagian[] = [
    { nama: 'berhasil', teks: 'Berhasil!', kotak: abjad },
    ...abjad.map((nama, indeks) => ({ nama, indeks, teks: 'Ayo mengeja!', kotak: abjad })),
    ...suku.map((nama, indeks) => ({ nama, indeks, teks: 'Baca per suku kata', kotak: suku })),
    { nama: kalimat, teks },
  ]
  if (gerak.kata === 'menari') bagian.push({ nama: 'akhir', teks: gerak.hasil })
  return bagian
}
