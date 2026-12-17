import { batuTidur, type Gerak } from '../data/cerita'

// Data lama juga berisi kata latihan dan bintang dari permainan lain.
export function progresCerita(selesai: string[], { aksi } = batuTidur) {
  const jumlah = aksi.filter(a => selesai.includes(a.kata)).length
  const berikut = aksi.find(a => !selesai.includes(a.kata))
  return { jumlah, berikut }
}

export function bacaProgres(cerita = batuTidur): string[] {
  try {
    const data = JSON.parse(localStorage.getItem(cerita.penyimpanan) ?? '{}')
    return Array.isArray(data.selesai) ? data.selesai.filter((k: unknown) => typeof k === 'string') : []
  } catch {
    return []
  }
}

export function tuntaskan(selesai: string[], kata: Gerak['kata'], cerita = batuTidur) {
  if (selesai.includes(kata)) return selesai
  const baru = [...selesai, kata]
  try {
    const data = JSON.parse(localStorage.getItem(cerita.penyimpanan) ?? '{}')
    localStorage.setItem(cerita.penyimpanan, JSON.stringify({ ...data, selesai: baru, bintang: (Number(data?.bintang) || 0) + 1 }))
  } catch { /* Tetap bisa bermain jika penyimpanan dibatasi. */ }
  return baru
}
