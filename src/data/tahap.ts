import { kataPerLevel, type Kata } from './kata'
import type { Progres } from '../lib/progres'

export const wilayah = ['Kebun Pagi', 'Lembah Senja', 'Bukit Malam']

const cerita = [
  {
    nama: 'Kotak Kiko', stiker: 'Daun',
    awal: 'Kiko menemukan enam lentera kosong di bawah pohon. “Untuk pesta nanti malam!” kata Bubu. Yuk, isi lentera pertama dengan cahaya kata.',
    akhir: 'Lentera daun bersinar! Di balik daunnya ada gambar jalan menuju kolam.',
  },
  {
    nama: 'Di tepi kolam', stiker: 'Ikan',
    awal: 'Plung! Lentera kedua jatuh ke kolam. Ikan kecil mau mendorongnya ke tepi. Ayo kita bantu dengan lima kata!',
    akhir: 'Hup! Kiko menangkap lentera ikan. Dari seberang kolam terdengar suara lonceng.',
  },
  {
    nama: 'Lonceng desa', stiker: 'Lonceng',
    awal: 'Ting, ting! Bubu melihat teman-teman di desa. Nyalakan lentera lonceng untuk mengajak mereka ke pesta.',
    akhir: 'Semua ikut! Kiko mencium harum bunga dari ujung jalan. Ke sana, yuk!',
  },
  {
    nama: 'Jalan bunga', stiker: 'Bunga',
    awal: 'Hari mulai gelap. Bunga-bunga menutup jalan setapak. Bisakah kata-katamu membuat kelopaknya mekar?',
    akhir: 'Kelopak terbuka satu per satu. Sekarang kita bisa mendaki bukit bersama!',
  },
  {
    nama: 'Jejak bulan', stiker: 'Bulan',
    awal: 'Di lereng bukit, bulan bersembunyi di balik awan. Bubu terbang mencari jalan. Bantu Kiko mengikuti jejaknya!',
    akhir: 'Bulan muncul lagi! Di puncak bukit ada satu kait kosong untuk lentera terakhir.',
  },
  {
    nama: 'Puncak bintang', stiker: 'Bintang',
    awal: 'Bubu menggantung lentera bintang tinggi sekali. Yuk, kirim lima percikan cahaya sampai ke atas!',
    akhir: 'Lentera bintang berkilau di atas bukit. Apakah keenam lentera sudah menyala?',
  },
]

export const tahap = cerita.map((bab, id) => {
  const level: Kata['level'] = id < 2 ? 1 : id < 4 ? 2 : 3
  const mulai = (id % 2) * 5
  return { ...bab, id, level, kata: kataPerLevel(level).slice(mulai, mulai + 5) }
})
export type Tahap = typeof tahap[number]

export function sisa(bab: Tahap, progres: Progres) {
  return bab.kata.filter(k => !progres.selesai.includes(k.kata))
}

export function berikutnya(progres: Progres) {
  return tahap.find(bab => sisa(bab, progres).length > 0)
}

export function raihBintang(progres: Progres, kata: string): Progres {
  return {
    selesai: progres.selesai.includes(kata) ? progres.selesai : [...progres.selesai, kata],
    bintang: progres.bintang + 1,
  }
}
