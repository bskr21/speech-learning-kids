import { simulasi } from './layanan'
import { penawaran } from './penawaran'
import { idValid, statusValid, type StatusPesanan } from './statusPesanan'

export interface Transaksi {
  id: string
  status: StatusPesanan
  dibuat: number
  dibayar?: number
  hingga?: number
  cerita: number[]
  audio: boolean
  total: number
}

function waktu(n: unknown): n is number {
  return typeof n === 'number' && Number.isSafeInteger(n) && n > 0 && n < 8640000000000000
}

function valid(t: Transaksi) {
  if (!idValid(t?.id) || !statusValid(t.status) || !waktu(t.dibuat) ||
      !Number.isSafeInteger(t.total) || t.total <= 0 || typeof t.audio !== 'boolean' ||
      !Array.isArray(t.cerita) || !t.cerita.every(n => penawaran.judul.includes(n)) ||
      new Set(t.cerita).size !== t.cerita.length || (!t.cerita.length && !t.audio)) return false
  if (t.status !== 'berhasil' && t.status !== 'dikembalikan') return t.dibayar === undefined && t.hingga === undefined
  if (!waktu(t.dibayar) || t.dibayar < t.dibuat) return false
  return t.status === 'berhasil' && t.cerita.length ? waktu(t.hingga) && t.hingga > t.dibayar : t.hingga === undefined
}

export async function muatPembelian(akun: string, signal: AbortSignal): Promise<Transaksi[] | 'sesi'> {
  const res = await fetch(simulasi ? '/api/uji?aksi=pembelian' : '/api/pembelian', {
    cache: 'no-store', redirect: 'error', signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
  })
  if (res.status === 401 || res.status === 403) return 'sesi'
  if (!res.ok) throw new Error('Riwayat belum tersedia')
  const { idAkun, transaksi } = await res.json()
  if (idAkun !== akun) return 'sesi'
  if (!Array.isArray(transaksi) || !transaksi.every(valid) ||
      new Set(transaksi.map(t => t.id)).size !== transaksi.length) throw new Error('Riwayat tidak lengkap')
  return transaksi.sort((a, b) => b.dibuat - a.dibuat)
}

export function tanggal(waktu: number) {
  return new Date(waktu).toLocaleDateString('id-ID', { dateStyle: 'long', timeZone: 'Asia/Jakarta' })
}
