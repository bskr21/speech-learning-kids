import type { Aksi } from '../data/aksi'

// Pertahankan kunci progres lama walau perintah yang diketik berubah.
export function perintah(gerak: Aksi) {
  if (gerak.kata === 'dorong') return 'push'
  if (gerak.kata === 'menyeberang') return 'jembatan'
  return gerak.kata
}

export function langkahKetik(gerak: Aksi, jumlah: number) {
  const kata = perintah(gerak)
  const kali = gerak.kata === 'dorong' ? 3 : 1
  const akhir = kata.length * kali
  const selesai = jumlah >= akhir
  const posisi = selesai ? kata.length : jumlah % kata.length
  return {
    kata, posisi, selesai, kali,
    putaran: Math.min(kali, Math.floor(jumlah / kata.length) + 1),
    target: selesai ? '' : kata[posisi],
    progres: Math.min(1, jumlah / akhir),
  }
}

export function hurufKetik(e: KeyboardEvent) {
  if (e.defaultPrevented || e.repeat || e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return
  if (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.matches('input, textarea, select'))) return
  if (/^[a-z]$/i.test(e.key)) return e.key.toLowerCase()
}
