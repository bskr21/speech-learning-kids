import { simulasi } from './layanan'
import type { rincian } from './penawaran'

export type Ringkasan = ReturnType<typeof rincian>
export const ruteKasir = '/orang-tua/kasir-uji/'

export async function buatPesanan(idAkun: string, isi: Ringkasan, kunci: string, signal: AbortSignal) {
  if (!simulasi || (!isi.cerita.length && !isi.audio)) throw new Error('Kasir tidak tersedia')
  const res = await fetch('/api/uji?aksi=pesan', {
    method: 'POST', redirect: 'error', signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': kunci, 'X-Simulasi': '1' },
    body: JSON.stringify({ idAkun, cerita: isi.cerita, bulan: isi.bulan, total: isi.total,
      audio: isi.audio, wali: true }),
  })
  if (res.status === 401 || res.status === 409) return null
  if (!res.ok && res.status !== 412) throw new Error('Gagal membuat pesanan')
  const data = await res.json()
  if (data.idAkun !== idAkun || typeof data.id !== 'string' || !/^uji-[a-z0-9-]{1,64}$/.test(data.id)) {
    throw new Error('Pesanan tidak cocok')
  }
  return { tujuan: ruteKasir + data.id, tertunda: res.status === 412 }
}
