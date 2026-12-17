import type { Gerak } from '../data/cerita'
import type { Aksi } from '../data/aksi'
import type { Klip } from '../data/suara'
import { huruf } from './panduan'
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

export interface Bagian {
  nama: Klip
  teks: string
  kotak?: readonly string[]
  indeks?: number
}

export function bacaan(gerak: Gerak): Bagian[] {
  const [suku, kalimat, teks] = 'suku' in gerak
    ? [gerak.suku, gerak.contoh, gerak.kalimat] as const
    : contoh[gerak.kata]
  const abjad = [...perintah(gerak)].filter(huruf)
  const bagian: Bagian[] = [
    { nama: 'ikutiAku', teks: 'Berhasil! Ayo ikuti aku mengeja!', kotak: abjad },
    ...abjad.map((nama, indeks) => ({ nama, indeks, teks: 'Ayo mengeja!', kotak: abjad })),
    ...suku.map((nama, indeks) => ({ nama, indeks, teks: 'Baca per suku kata', kotak: suku })),
    { nama: kalimat, teks },
  ]
  if (gerak.kata === 'menari') bagian.push({ nama: 'akhir', teks: gerak.hasil })
  if (gerak.kata === 'terbangkan') bagian.push({ nama: 'akhirLayang', teks: gerak.hasil })
  return bagian
}
