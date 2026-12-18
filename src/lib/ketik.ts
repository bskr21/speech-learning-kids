import type { Gerak } from '../data/cerita'

// Pertahankan kunci progres lama walau perintah yang diketik berubah.
export function perintah(gerak: Gerak) {
  if (gerak.kata === 'menyeberang') return 'jembatan'
  return gerak.kata
}

export function langkahKetik(gerak: Gerak, jumlah: number) {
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
  // Panel pratinjau dapat memesan huruf biasa sebelum giliran mengetik.
  const diGim = e.target instanceof HTMLElement && (e.target === document.body || e.target.closest('#utama'))
  if (e.defaultPrevented && !diGim) return
  if (e.repeat || e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return
  if (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.matches('input, textarea, select'))) return
  if (/^[a-z]$/i.test(e.key)) return e.key.toLowerCase()
}
