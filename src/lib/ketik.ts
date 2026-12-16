import type { Aksi } from '../data/aksi'

// Pertahankan kunci progres lama walau perintah yang diketik berubah.
export function perintah(gerak: Aksi) {
  if (gerak.kata === 'menyeberang') return 'jembatan'
  return gerak.kata
}

export function langkahKetik(gerak: Aksi, jumlah: number) {
  const kata = perintah(gerak)
  const selesai = jumlah >= kata.length
  return {
    kata, selesai,
    posisi: Math.min(jumlah, kata.length),
    target: kata[jumlah] ?? '',
    progres: Math.min(1, jumlah / kata.length),
  }
}

export function hurufKetik(e: KeyboardEvent) {
  if (e.defaultPrevented || e.repeat || e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return
  if (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.matches('input, textarea, select'))) return
  if (/^[a-z]$/i.test(e.key)) return e.key.toLowerCase()
}
