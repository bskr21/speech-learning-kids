const KUNCI = 'pk:progres'
export interface Progres { selesai: string[]; bintang: number }

export function bacaProgres(): Progres {
  try {
    const x = JSON.parse(localStorage.getItem(KUNCI) ?? '{}')
    return { selesai: Array.isArray(x.selesai) ? x.selesai : [], bintang: Number(x.bintang) || 0 }
  } catch {
    return { selesai: [], bintang: 0 }
  }
}
export function simpanProgres(p: Progres) {
  try { localStorage.setItem(KUNCI, JSON.stringify(p)) } catch { /* abaikan */ }
}
