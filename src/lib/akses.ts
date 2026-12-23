import { batuTidur, layangan, type Cerita } from '../data/cerita'

const gratis = new Set([batuTidur.nomor, layangan.nomor])

// Status per judul dari server. Hak nama dan progres bukan bukti kepemilikan.
export type Hak = 'aktif' | 'kedaluwarsa'
export type Koleksi = Readonly<Partial<Record<number, Hak>>>
export const statusAudio = ['baru', 'diproses', 'siap', 'gagal'] as const
export type StatusAudio = typeof statusAudio[number]
export interface HakKeluarga {
  koleksi: Koleksi
  idAkun?: string
  email?: string
  pesananTerakhir?: string
  berlakuHingga?: number
  hakNama?: Hak
  audio?: StatusAudio
  sapaan?: { id: string, digunakan: boolean }
}
export type Akses =
  | ({ status: 'siap' } & HakKeluarga)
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

// Lanjutkan ke cerita berikut yang dapat dimainkan, kembali ke awal setelah judul terakhir.
export function ceritaBerikut(daftar: Cerita[], sekarang: Cerita, akses: Akses) {
  const i = daftar.indexOf(sekarang)
  return [...daftar.slice(i + 1), ...daftar.slice(0, i)].find(c => bisaMain(c, akses))
}
