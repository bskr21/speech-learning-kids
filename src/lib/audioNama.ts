import { simulasi, tersedia } from './layanan'
import { validasiNama } from './nama'
import contoh from '../assets/sapaan-kustom.mp3'

export const layananAudio = simulasi || (tersedia && import.meta.env.VITE_AUDIO_NAMA === 'aktif')
export const klipNama = simulasi ? contoh : '/api/audio-nama/klip'

export function permintaanAudio(idAkun: string, lengkap: string, panggilan: string, uji: boolean) {
  const namaLengkap = validasiNama(lengkap, 'lengkap').nama
  const namaPanggilan = validasiNama(panggilan).nama
  if (!namaLengkap || !namaPanggilan) throw new Error('Periksa kedua nama.')
  return uji ? { idAkun, wali: true } : { idAkun, wali: true, namaLengkap, namaPanggilan }
}

export async function buatAudio(idAkun: string, lengkap: string, panggilan: string, kunci: string) {
  if (!layananAudio) throw new Error('Layanan belum tersedia')
  const res = await fetch(simulasi ? '/api/uji?aksi=audio' : '/api/audio-nama', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(12000),
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': kunci, ...(simulasi && { 'X-Simulasi': '1' }) },
    body: JSON.stringify(permintaanAudio(idAkun, lengkap, panggilan, simulasi)),
  })
  if (res.status === 401 || res.status === 403 || res.status === 409) return 'periksa'
  if (res.status !== 202 || (await res.json()).idAkun !== idAkun) throw new Error('Gagal membuat audio')
  return 'diterima'
}

const pengaturan = simulasi ? '/api/uji?aksi=kelola' : '/api/audio-nama/pengaturan'
export type Tindakan = 'jeda' | 'aktifkan' | 'hapus'

// Kedua nama hanya diminta saat orang tua membuka pengaturan.
export async function bacaSapaan(idAkun: string, idSapaan: string, signal: AbortSignal) {
  if (!layananAudio) throw new Error('Layanan belum tersedia')
  const res = await fetch(pengaturan, {
    cache: 'no-store', redirect: 'error', signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
  })
  if (!res.ok) throw new Error('Sapaan belum tersedia')
  const data = await res.json()
  const lengkap = validasiNama(data.namaLengkap, 'lengkap').nama
  const panggilan = validasiNama(data.namaPanggilan).nama
  if (data.idAkun !== idAkun || data.idSapaan !== idSapaan || !lengkap || !panggilan) {
    throw new Error('Periksa akun dan sapaan')
  }
  return { lengkap, panggilan }
}

export async function kelolaSapaan(idAkun: string, idSapaan: string, tindakan: Tindakan, kunci: string) {
  if (!layananAudio) throw new Error('Layanan belum tersedia')
  const res = await fetch(pengaturan, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(12000),
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': kunci, ...(simulasi && { 'X-Simulasi': '1' }) },
    body: JSON.stringify({ idAkun, idSapaan, tindakan, konfirmasi: tindakan === 'hapus' }),
  })
  if (res.status !== 204) throw new Error('Perubahan belum dikonfirmasi')
}
