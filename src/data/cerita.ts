import { aksiNaga, type AksiNaga } from './naga'
import { aksiKereta, type AksiKereta } from './kereta'
import { aksiKonser, type AksiKonser } from './konser'
import { aksi, wilayahAksi, type Aksi } from './aksi'
import { aksiLayangan, type AksiLayangan } from './layangan'
import { aksiPaus, type AksiPaus } from './paus'
import { aksiBintang, type AksiBintang } from './bintang'

export type Gerak = Aksi | AksiLayangan | AksiPaus | AksiBintang | AksiKereta | AksiKonser | AksiNaga

export function punyaNaskahSuara(gerak: Gerak): gerak is Aksi | AksiLayangan {
  return !('suku' in gerak) || 'contoh' in gerak
}

// TIUP, NAIK dan PANGGIL juga dipakai dalam cerita lain.
export function diLangit(gerak: Gerak): gerak is AksiBintang {
  return 'latar' in gerak && gerak.latar === 'malam'
}

export function diKonser(gerak: Gerak): gerak is AksiKonser {
  return 'latar' in gerak && gerak.latar === 'hujan'
}

export function diKereta(gerak: Gerak): gerak is AksiKereta {
  return 'latar' in gerak && gerak.latar === 'kereta'
}

export function diGua(gerak: Gerak): gerak is AksiNaga {
  return 'latar' in gerak && gerak.latar === 'gua'
}

export function diTeluk(gerak: Gerak): gerak is AksiPaus {
  return !('latar' in gerak) && !punyaNaskahSuara(gerak)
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

export const bintang: Cerita = {
  judul: 'Bintang Kecil', nomor: 4, rute: '/main/bintang', penyimpanan: 'pk:progres:bintang',
  tujuan: 'Bantu Bintang Kecil pulang ke ekor Kelinci Langit sebelum Bulan terbenam!',
  wilayah: ['Bunga yang bersin', 'Bukit paling tinggi', 'Jalan pulang'], aksi: aksiBintang,
}

export const kereta: Cerita = {
  judul: 'Kereta Cegukan', nomor: 5, rute: '/main/kereta', penyimpanan: 'pk:progres:kereta',
  tujuan: 'Cari penyebab peluit cegukan agar kereta bisa ikut parade mainan!',
  wilayah: ['Hik, hik!', 'Cari si penggelitik', 'Peluit kembali merdu'], aksi: aksiKereta,
}

export const konser: Cerita = {
  judul: 'Konser Tetes Hujan', nomor: 6, rute: '/main/konser', penyimpanan: 'pk:progres:konser',
  tujuan: 'Bantu Kiko dan Bubu mengubah bunyi hujan menjadi konser kebun!',
  wilayah: ['Nada pertama', 'Tiga mangkuk', 'Semua ikut bermain'], aksi: aksiKonser,
}

export const surat: Cerita = {
  judul: 'Surat untuk Naga', nomor: 7, rute: '/main/naga', penyimpanan: 'pk:progres:naga',
  tujuan: 'Cari pemilik surat lewat cap tiga sisik dan antar undangannya!',
  wilayah: ['Petunjuk di amplop', 'Menuju gua', 'Undangan rahasia'], aksi: aksiNaga,
}

export const semuaCerita = [batuTidur, layangan, paus, bintang, kereta, konser, surat]
