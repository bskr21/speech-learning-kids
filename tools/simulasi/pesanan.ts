import { randomUUID } from 'node:crypto'
import { rincian } from '../../src/lib/penawaran.ts'
import { statusValid, type StatusPesanan } from '../../src/lib/statusPesanan.ts'

type Isi = ReturnType<typeof rincian>
export interface PesananUji extends Isi {
  id: string
  status: StatusPesanan
  lunasPada?: number
}

export function baru(isi: Isi): PesananUji {
  return { ...isi, id: 'uji-' + randomUUID().slice(0, 13), status: 'menunggu' }
}

export function barang(isi: Isi) {
  return [...isi.cerita.map(String), ...(isi.audio ? ['audio'] : [])]
}

// Satu pesanan terakhir per akun contoh. Tidak ada data pribadi di cookie uji.
export function simpan(p: PesananUji) {
  return [p.id, p.status, p.lunasPada ?? 0, ...barang(p)].join('.')
}

export function bacaPesanan(nilai = ''): PesananUji | undefined {
  const [id, status, waktu, ...item] = nilai.split('.')
  if (!/^uji-[a-f0-9-]{13}$/.test(id) || !statusValid(status)) return
  const isi = rincian({ koleksi: {} }, item.map(Number), item.includes('audio'))
  if (!isi.total || barang(isi).join('.') !== item.join('.')) return
  const lunasPada = Number(waktu)
  if (status === 'menunggu' && lunasPada > 0) {
    return { ...isi, id, status: Date.now() >= lunasPada ? 'berhasil' : 'menunggu', lunasPada }
  }
  return { ...isi, id, status }
}
