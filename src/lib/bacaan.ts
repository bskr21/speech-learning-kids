import { punyaNaskahSuara, type Gerak } from '../data/cerita'
import type { AksiLayangan } from '../data/layangan'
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

// Ketiga instruksi ini berlaku di beberapa cerita, tanpa kalimat contoh dari cerita lain.
export function instruksiBersama(kata: Gerak['kata']) {
  if (kata === 'jembatan') return 'menyeberang'
  if (kata === 'tiup' || kata === 'naik') return kata
  return null
}

// Gunakan hanya potongan yang cocok dengan bunyi suku kata, bukan nama huruf.
const sukuTersedia = new Map<string, Klip>(
  (['ti', 'up', 'na', 'ik', 'jem', 'ba', 'tan', 'ber', 'de', 'kat', 'tang', 'kan', 'i', 'u'] as const)
    .map(k => [k, k]),
)

export function rekamanSuku(teks: string) {
  return sukuTersedia.get(teks)
}

export interface Bagian {
  nama: Klip | null
  tokoh?: string
  teks: string
  kotak?: readonly string[]
  indeks?: number
  sukuKata?: boolean
}

export function bacaan(gerak: Aksi | AksiLayangan): (Bagian & { nama: Klip })[]
export function bacaan(gerak: Gerak): Bagian[]
export function bacaan(gerak: Gerak): Bagian[] {
  const abjad = [...perintah(gerak)].filter(huruf)
  const tanpaRekaman = !punyaNaskahSuara(gerak)
  const [suku, kalimat, teks] = tanpaRekaman
    ? [gerak.suku, null, gerak.kalimat] as const
    : 'suku' in gerak ? [gerak.suku, gerak.contoh, gerak.kalimat] as const : contoh[gerak.kata]
  // Jangan putar separuh kata bila salah satu suku belum direkam.
  const lengkap = !kalimat && suku.every(s => rekamanSuku(s))
  const bagian: Bagian[] = [
    { nama: 'ikutiAku', teks: 'Berhasil! Ayo ikuti aku mengeja!', kotak: abjad },
    ...abjad.map((nama, indeks) => ({ nama, indeks, teks: 'Ayo mengeja!', kotak: abjad })),
    ...suku.map((s, indeks) => ({
      nama: kalimat ? suku[indeks] : lengkap ? rekamanSuku(s) ?? null : null,
      indeks, teks: 'Baca per suku kata', kotak: suku, sukuKata: true,
    })),
    { nama: kalimat, teks },
  ]
  if ('reaksi' in gerak) bagian.unshift(...gerak.reaksi.map(dialog => ({ nama: null, ...dialog })))
  if (gerak.kata === 'menari') bagian.push({ nama: 'akhir', teks: gerak.hasil })
  if (gerak.kata === 'terbangkan') bagian.push({ nama: 'akhirLayang', teks: gerak.hasil })
  return bagian
}
