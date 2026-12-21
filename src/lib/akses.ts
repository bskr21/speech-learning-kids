import { batuTidur, layangan, type Cerita } from '../data/cerita'

const gratis = new Set([batuTidur.nomor, layangan.nomor])

// Status per judul dari server. Hak nama dan progres bukan bukti kepemilikan.
export type Hak = 'aktif' | 'kedaluwarsa'
export type Koleksi = Readonly<Partial<Record<number, Hak>>>
export type Akses =
  | { status: 'siap', koleksi: Koleksi }
  | { status: 'memuat' | 'gagal' }

export const tamu: Akses = { status: 'siap', koleksi: {} }

export function aksesCerita(cerita: Cerita, akses: Akses) {
  if (gratis.has(cerita.nomor)) return 'gratis'
  if (akses.status !== 'siap') return 'terkunci'
  const hak = akses.koleksi[cerita.nomor]
  if (hak === 'aktif') return 'dimiliki'
  return hak === 'kedaluwarsa' ? 'kedaluwarsa' : 'terkunci'
}

export function bisaMain(cerita: Cerita, akses: Akses) {
  const hak = aksesCerita(cerita, akses)
  return hak === 'gratis' || hak === 'dimiliki'
}

export function infoCerita(cerita: Cerita) {
  return '/orang-tua?cerita=' + cerita.nomor
}
