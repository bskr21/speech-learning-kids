import { semuaCerita } from '../data/cerita'
import type { HakKeluarga } from '../lib/akses'

// Hanya untuk artefak uji lokal. Tidak ada parameter URL atau penyimpanan yang
// dapat mengaktifkan profil ini di build web.
export const keluarga = import.meta.env.MODE === 'keluarga' ? {
  nama: 'Kenzra',
  panggilan: 'Ken',
  muat: async (): Promise<HakKeluarga> => ({
    koleksi: Object.fromEntries(semuaCerita.map(c => [c.nomor, 'aktif'])),
    hakNama: 'aktif',
    idAkun: 'uji-lokal',
  }),
} : undefined

export const pujianAkhir = keluarga ? `Hebat, ${keluarga.panggilan}!` : 'Hebat!'
export const suratSampai = keluarga ? `Suratnya sampai, ${keluarga.panggilan}!` : 'Suratnya sampai!'
