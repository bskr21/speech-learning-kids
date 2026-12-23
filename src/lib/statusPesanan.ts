export const rutePesanan = '/orang-tua/pesanan/'
export const idValid = (id: unknown): id is string =>
  typeof id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(id)

export const statusPesanan = ['menunggu', 'berhasil', 'gagal', 'kedaluwarsa', 'dikembalikan'] as const
export const namaStatus = {
  menunggu: 'Menunggu pembayaran', berhasil: 'Pembayaran berhasil', gagal: 'Pembayaran gagal',
  kedaluwarsa: 'Pesanan kedaluwarsa', dikembalikan: 'Dana dikembalikan',
}
export type StatusPesanan = typeof statusPesanan[number]
export function statusValid(nilai: unknown): nilai is StatusPesanan {
  return statusPesanan.some(s => s === nilai)
}
