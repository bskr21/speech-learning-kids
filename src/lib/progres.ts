import { batuTidur, layangan, type Cerita, type Gerak } from '../data/cerita'

// Data lama juga berisi kata latihan dan bintang dari permainan lain.
export function progresCerita(selesai: string[], { aksi } = batuTidur) {
  const jumlah = aksi.filter(a => selesai.includes(a.kata)).length
  const berikut = aksi.find(a => !selesai.includes(a.kata))
  return { jumlah, berikut }
}

// Aksi ketujuh berganti nama. Progres dan tautan lama tetap berlaku.
export function kataTerkini(kata: string, cerita = batuTidur) {
  return cerita === layangan && kata === 'simpul' ? 'ikat' : kata
}

function kunci(cerita: Cerita, akun?: string) {
  if (akun && import.meta.env.MODE !== 'keluarga') return cerita.penyimpanan + ':akun:' + akun
  return import.meta.env.MODE === 'keluarga' ? 'uji:' + cerita.penyimpanan : cerita.penyimpanan
}

export function bacaProgres(cerita = batuTidur, akun?: string): string[] {
  try {
    const data = JSON.parse(localStorage.getItem(kunci(cerita, akun)) ?? '{}')
    if (!Array.isArray(data.selesai)) return []
    const kata: string[] = data.selesai.filter((k: unknown) => typeof k === 'string')
    return [...new Set(kata.map(k => kataTerkini(k, cerita)))]
  } catch {
    return []
  }
}

export function tuntaskan(selesai: string[], kata: Gerak['kata'], cerita = batuTidur, akun?: string) {
  if (selesai.includes(kata)) return selesai
  const baru = [...selesai, kata]
  try {
    const data = JSON.parse(localStorage.getItem(kunci(cerita, akun)) ?? '{}')
    localStorage.setItem(kunci(cerita, akun), JSON.stringify({ ...data, selesai: baru, bintang: (Number(data?.bintang) || 0) + 1 }))
  } catch { /* Tetap bisa bermain jika penyimpanan dibatasi. */ }
  return baru
}

export function progresLokal(cerita: Cerita, akun?: string) {
  return progresCerita(bacaProgres(cerita, akun), cerita)
}

export function labelMain({ jumlah, berikut }: ReturnType<typeof progresCerita>) {
  return !berikut ? 'Main lagi' : jumlah ? 'Lanjut' : 'Main'
}

export function ruteLanjut(cerita: Cerita, progres = progresLokal(cerita)) {
  return cerita.rute + '#' + (progres.jumlah && progres.berikut ? progres.berikut.kata : 'ketik')
}
