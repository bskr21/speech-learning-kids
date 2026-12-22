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
