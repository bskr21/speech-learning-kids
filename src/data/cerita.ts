import { aksi, wilayahAksi, type Aksi } from './aksi'
import { aksiLayangan, type AksiLayangan } from './layangan'
import { aksiPaus, type AksiPaus } from './paus'

export type Gerak = Aksi | AksiLayangan | AksiPaus
export function diTeluk(gerak: Gerak): gerak is AksiPaus {
  return 'suku' in gerak && !('contoh' in gerak)
}

export interface Cerita {
  judul: string
  nomor: number
  rute: string
  penyimpanan: string
  tujuan: string
  wilayah: string[]
  aksi: readonly Gerak[]
}

export const batuTidur: Cerita = {
  judul: 'Berburu Kue', nomor: 1, rute: '/main', penyimpanan: 'pk:progres',
  tujuan: 'Bantu Kiko dan Bubu mencapai pesta kue stroberi.',
  wilayah: wilayahAksi, aksi,
}

export const layangan: Cerita = {
  judul: 'Layangan Merah', nomor: 2, rute: '/main/layangan', penyimpanan: 'pk:progres:layangan',
  tujuan: 'Tolong ulat kecil dan terbangkan lagi layangan merah Kiko!',
  wilayah: ['Jejak merah', 'Tolong ulat', 'Kembali ke langit'], aksi: aksiLayangan,
}

export const paus: Cerita = {
  judul: 'Paus Kecil', nomor: 3, rute: '/main/paus', penyimpanan: 'pk:progres:paus',
  tujuan: 'Bantu Paus Kecil menemukan Ibu di balik kabut!',
  wilayah: ['Suara di balik karang', 'Jalan ke teluk', 'Lagu untuk Ibu'], aksi: aksiPaus,
}
