import { normalisasi } from '../lib/match'

export const tingkat = ['Mudah', 'Sedang', 'Menantang']
export const aksi = [
  { kata: 'dorong', level: 2, misi: 'Ketik PUSH 3 kali untuk mendorong!', hasil: 'Hore! Batunya menggelinding!' },
  { kata: 'lompat', level: 2, misi: 'Ketik agar kita melompat!', hasil: 'Hup! Kita melompati balok kayu.' },
  { kata: 'menyeberang', level: 3, misi: 'Ketik untuk memasang papan!', hasil: 'Jembatan jadi! Ayo menyeberang!' },
  { kata: 'lari', level: 1, misi: 'Ayo ke bendera merah!', hasil: 'Kiko dan Bubu berlari ke garis akhir.' },
  { kata: 'tiup', level: 1, misi: 'Buat kincir berputar!', hasil: 'Tiupanmu memutar kincir!' },
  { kata: 'naik', level: 1, misi: 'Ayo naik ke atas pohon!', hasil: 'Kiko dan Bubu naik bersama.' },
  { kata: 'putar', level: 2, misi: 'Putar roda warna!', hasil: 'Roda berputar sampai berhenti.' },
  { kata: 'menari', level: 3, misi: 'Ayo ikuti irama musik!', hasil: 'Asyik! Kiko dan Bubu menari.' },
  { kata: 'berjinjit', level: 3, misi: 'Ssst, ada kucing tidur!', hasil: 'Kita berjinjit. Kucing tetap tidur.' },
] as const
export type Aksi = typeof aksi[number]

const bunyi: Record<string, string> = {
  b: 'be', c: 'ce', d: 'de', f: 'ef', g: 'ge', h: 'ha', j: 'je', k: 'ka',
  l: 'el', m: 'em', n: 'en', p: 'pe', q: 'ki', r: 'er', s: 'es', t: 'te',
  v: 've', w: 'we', x: 'eks', y: 'ye', z: 'zet',
}
export const namaHuruf = (huruf: string) => bunyi[huruf] ?? huruf

// Satu perintah atau satu huruf per giliran. Jangan jalankan "jangan lompat".
export function cocokAksi(target: string, alternatif: string[]) {
  return alternatif.some(teks => {
    const hasil = normalisasi(teks)
    return hasil === target || hasil === namaHuruf(target)
  })
}

export function pilihanHuruf(kata: string, indeks: number) {
  const target = kata[indeks]
  const lain = Array.from(new Set(kata + 'aiu')).filter(h => h !== target)
  const ambil = () => lain.splice(Math.floor(Math.random() * lain.length), 1)[0]
  const opsi = [ambil(), ambil()]
  opsi.splice(Math.floor(Math.random() * 3), 0, target)
  return opsi
}
