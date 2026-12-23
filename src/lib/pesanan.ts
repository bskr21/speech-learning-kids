import { simulasi } from './layanan'
import { idValid, rutePesanan, statusValid, type StatusPesanan } from './statusPesanan'
import { penawaran, type rincian } from './penawaran'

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
  return { tujuan: (res.status === 412 ? rutePesanan : ruteKasir) + data.id, tertunda: res.status === 412 }
}

export interface Pesanan extends Ringkasan {
  id: string
  status: StatusPesanan
  bisaLanjut: boolean
}

export async function bacaStatus(id: string, akun: string, signal: AbortSignal): Promise<Pesanan | 'hilang' | 'sesi'> {
  if (!idValid(id)) return 'hilang'
  const url = simulasi ? '/api/uji?aksi=status&id=' + id : '/api/pesanan/' + id
  const res = await fetch(url, {
    cache: 'no-store', redirect: 'error', signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
  })
  if (res.status === 401) return 'sesi'
  if (res.status === 403 || res.status === 404) return 'hilang'
  if (!res.ok) throw new Error('Gagal memeriksa pesanan')
  const data = await res.json()
  if (data?.id !== id || data.idAkun !== akun) return 'hilang'
  const { status, cerita, audio, bulan, total } = data
  if (!statusValid(status) || !Array.isArray(cerita) ||
      !cerita.every(n => penawaran.judul.includes(n)) || new Set(cerita).size !== cerita.length ||
      typeof audio !== 'boolean' || (!cerita.length && !audio) ||
      !Number.isSafeInteger(bulan) || bulan < 1 || !Number.isSafeInteger(total) || total < 1) {
    throw new Error('Rincian tidak lengkap')
  }
  return { id, status, cerita, audio, bulan, total, bisaLanjut: simulasi && status === 'menunggu' && data.bisaLanjut === true }
}
