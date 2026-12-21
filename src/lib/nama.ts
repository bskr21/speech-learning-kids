import type { Akses } from './akses'

export function namaLokal(akses: Akses) {
  if (akses.status !== 'siap' || akses.hakNama !== 'aktif' || !akses.idAkun) return
  try {
    const nama = localStorage.getItem('pk:nama:' + akses.idAkun)?.normalize().trim()
    if (nama && [...nama].length <= 16 && /^\p{L}[\p{L}\p{M} '’-]*$/u.test(nama)) return nama
  } catch { /* Penyimpanan dibatasi. Lanjutkan dengan sapaan umum. */ }
}

export function sapaAwal(teks: string, nama?: string) {
  if (!nama) return teks
  const salam = `Hai, ${nama}!`
  return teks.startsWith('Hai!') ? salam + teks.slice(4) : `${salam} ${teks}`
}
