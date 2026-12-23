import { randomUUID } from 'node:crypto'
import { rincian } from '../../src/lib/penawaran.ts'
import { statusValid, type StatusPesanan } from '../../src/lib/statusPesanan.ts'

type Isi = ReturnType<typeof rincian>
export interface PesananUji extends Isi {
  id: string
  status: StatusPesanan
  dibuat: number
  lunasPada?: number
}

export function baru(isi: Isi): PesananUji {
  return { ...isi, id: 'uji-' + randomUUID().slice(0, 13), dibuat: Date.now(), status: 'menunggu' }
}

export function barang(isi: Isi) {
  return [...isi.cerita.map(String), ...(isi.audio ? ['audio'] : [])]
}

// Simpan waktu tiap transaksi, termasuk pembayaran yang dikonfirmasi belakangan.
export function simpan(p: PesananUji) {
  return [p.id, p.status, p.dibuat, p.lunasPada ?? 0, ...barang(p)].join('.')
}

export function bacaPesanan(nilai: string): PesananUji | undefined {
  const [id, status, awal, waktu, ...item] = nilai.split('.')
  const dibuat = Number(awal)
  const lunasPada = Number(waktu)
  if (!/^uji-[a-f0-9-]{13}$/.test(id) || !statusValid(status) ||
      !Number.isSafeInteger(dibuat) || dibuat <= 0 || dibuat > Date.now() ||
      !Number.isSafeInteger(lunasPada) || (lunasPada && (lunasPada < dibuat || lunasPada > Date.now() + 15000))) return
  const isi = rincian({ koleksi: {} }, item.map(Number), item.includes('audio'))
  if (!isi.total || barang(isi).join('.') !== item.join('.')) return
  const lunas = status === 'menunggu' && lunasPada && Date.now() >= lunasPada
  return { ...isi, id, dibuat, status: lunas ? 'berhasil' : status, lunasPada: lunasPada || undefined }
}

export function bukti(p: PesananUji) {
  const { id, dibuat, status, cerita, audio, total } = p
  const dibayar = status === 'berhasil' || status === 'dikembalikan' ? p.lunasPada : undefined
  let hingga: number | undefined
  if (dibayar && cerita.length && status === 'berhasil') {
    const akhir = new Date(dibayar)
    akhir.setUTCMonth(akhir.getUTCMonth() + p.bulan)
    hingga = akhir.getTime()
  }
  return { id, dibuat, dibayar, hingga, status, cerita, audio, total }
}

// Transaksi bawaan punya ID yang sama saat akun contoh dibuka di HP lain.
export function bawaan(akun: string, cerita: number[], audio: boolean): PesananUji[] {
  if (!cerita.length && !audio) return []
  const dibuat = Date.UTC(new Date().getUTCFullYear() - Number(akun === 'kedaluwarsa'), 0, 1)
  return [{ ...rincian({ koleksi: {} }, cerita, audio), id: 'contoh-' + akun, status: 'berhasil', dibuat, lunasPada: dibuat }]
}
