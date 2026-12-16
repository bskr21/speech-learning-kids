import { normalisasi } from '../lib/match'

export const wilayahAksi = ['Tepi sungai', 'Kaki bukit', 'Puncak pesta']
export const dialog = {
  sapa: 'Hai, Kenzra! Aku Kiko, dan ini temanku Bubu.',
  kue: 'Ada kue stroberi di garis akhir! Mau ikut, Ken?',
  batu: 'Wah, batu tidur ini menutup jalan kita!',
  balok: 'Awas, Ken! Ada balok di tepi sungai!',
  sungai: 'Oh, papannya hilang! Bagaimana kita menyeberang?',
  kucing: 'Ssst, Ken. Ada kucing tidur di seberang sungai.',
  kincir: 'Lihat, Ken! Kincir penggerak lift ini berhenti.',
  roda: 'Kincirnya hidup! Roda warna ini kunci liftnya.',
  lift: 'Klik! Liftnya siap membawa kita ke puncak.',
  bendera: 'Itu bendera merahnya, Ken! Kuemu sudah dekat!',
  pesta: 'Hore, kita sampai! Yuk, rayakan sebelum makan kue!',
}

export const aksi = [
  { kata: 'dorong', pembuka: ['sapa', 'kue', 'batu'], misi: 'Ketik DORONG tiga kali, ya!', hasil: 'Hore! Batunya menggelinding!' },
  { kata: 'lompat', pembuka: ['balok'], misi: 'Ketik agar kita melompat!', hasil: 'Hup! Kita sampai di sungai.' },
  { kata: 'menyeberang', pembuka: ['sungai'], misi: 'Ketik untuk memasang papan!', hasil: 'Jembatan jadi! Ayo menyeberang!' },
  { kata: 'berjinjit', pembuka: ['kucing'], misi: 'Pelan-pelan, ya!', hasil: 'Kita lewat tanpa membangunkan kucing.' },
  { kata: 'tiup', pembuka: ['kincir'], misi: 'Buat kincir berputar!', hasil: 'Kincirnya berputar lagi!' },
  { kata: 'putar', pembuka: ['roda'], misi: 'Buka kunci lift!', hasil: 'Kunci lift terbuka!' },
  { kata: 'naik', pembuka: ['lift'], misi: 'Ayo naik ke puncak!', hasil: 'Kita sampai di puncak!' },
  { kata: 'lari', pembuka: ['bendera'], misi: 'Ayo ke bendera merah!', hasil: 'Kita sampai di garis akhir!' },
  { kata: 'menari', pembuka: ['pesta'], misi: 'Ayo ikuti irama musik!', hasil: 'Selamat, Ken! Ini kue stroberi untukmu!' },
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
