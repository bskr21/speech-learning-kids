import { aksi, wilayahAksi, type Aksi } from './aksi'
import { aksiLayangan, type AksiLayangan } from './layangan'

export type Gerak = Aksi | AksiLayangan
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
