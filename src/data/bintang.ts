export type TokohMalam = 'Kiko' | 'Bubu' | 'Bintang Kecil' | 'Awan Kecil' | 'Bunga'

function ucap(tokoh: TokohMalam, teks: string) {
  return { tokoh, teks }
}

export const penutupBintang = [
  ucap('Bubu', 'Ken, coba hitung! Satu… dua!'),
  ucap('Kiko', 'Berhasil, Ken! Bintang Kecil sudah pulang!'),
  ucap('Bintang Kecil', 'Terima kasih, Ken. Selamat tidur. Sampai besok malam!'),
]

const naskah = [
  {
    kata: 'buka', suku: ['bu', 'ka'],
    pembuka: [
      ucap('Kiko', 'Hai, Kenzra! Aku Kiko, dan ini temanku Bubu.'),
      ucap('Kiko', 'Ken, setiap malam Kelinci Langit bilang selamat tidur begini. Goyang, goyang!'),
      ucap('Bubu', 'Kok malam ini ekornya hilang?'),
      ucap('Kiko', 'Yuk, kita cari sebelum Bulan turun di balik bukit!'),
      ucap('Bunga', 'Ha… ha… hacii!'),
      ucap('Kiko', 'Bubu, sejak kapan bunga bisa bersin?'),
      ucap('Bubu', 'Ada yang berkilau di balik bunga itu! Yuk, kita buka kelopaknya pelan-pelan.'),
    ],
    misi: 'Siapa yang bersin?', hasil: 'Hacii!',
    kalimat: 'Kita buka kelopak bunga.',
  },
  {
    kata: 'bintang', suku: ['bin', 'tang'],
    pembuka: [
      ucap('Kiko', 'Wah! Bubu, lihat! Ada bintang di balik bunga!'),
      ucap('Bubu', 'Hah? Bintang jatuh di kebun kita?'),
      ucap('Bintang Kecil', 'Iya! Aku mau lihat bunga dari dekat. Eh, aku malah jatuh!'),
      ucap('Kiko', 'Ken, yuk, kita sapa Bintang Kecil!'),
    ],
    misi: 'Sapa Bintang Kecil!', hasil: 'Hai, Bintang Kecil!',
    kalimat: 'Ada bintang di balik bunga!',
  },
  {
    kata: 'lihat', suku: ['li', 'hat'],
    pembuka: [
      ucap('Bintang Kecil', 'Aku ingin pulang. Dari sini, semua bintang kelihatan sama.'),
      ucap('Bubu', 'Ken, coba lihat ke kolam. Seluruh langit ada di sana!'),
    ],
    misi: 'Temukan rumah Bintang Kecil!', hasil: 'Itu rumahnya!',
    kalimat: 'Lihat, itu ekor kelinci!',
  },
  {
    kata: 'tangga', suku: ['tang', 'ga'],
    pembuka: [
      ucap('Bintang Kecil', 'Itu rumahku! Akulah ekor yang bergoyang setiap malam!'),
      ucap('Kiko', 'Dari puncak bukit kita lebih dekat ke langit.'),
      ucap('Bubu', 'Wah, curam sekali! Ken, yuk, kita buat tangga dari batu!'),
    ],
    misi: 'Buat tangga batu!', hasil: 'Tangganya siap!',
    kalimat: 'Kita buat tangga batu.',
  },
  {
    kata: 'puncak', suku: ['pun', 'cak'],
    pembuka: [
      ucap('Bubu', 'Tangganya sudah siap! Ken, ayo ke puncak bukit!'),
      ucap('Kiko', 'Pegangan, ya, Bintang Kecil!'),
      ucap('Bintang Kecil', 'Kalau sudah di puncak, aku bisa menyentuh langit, ya?'),
    ],
    misi: 'Capai puncak bukit!', hasil: 'Kita sampai!',
    kalimat: 'Kita sampai di puncak bukit!',
  },
  {
    kata: 'panggil', suku: ['pang', 'gil'],
    pembuka: [
      ucap('Bintang Kecil', 'Wah, langitnya masih jauh juga!'),
      ucap('Bubu', 'Ada Awan Kecil! Ayo, kita panggil dia!'),
      ucap('Kiko', 'Awan Kecil, boleh kami minta tolong?'),
    ],
    misi: 'Ajak Awan Kecil mendekat!', hasil: 'Awan Kecil datang!',
    kalimat: 'Kita panggil Awan Kecil.',
  },
  {
    kata: 'naik', suku: ['na', 'ik'],
    pembuka: [
      ucap('Awan Kecil', 'Mau pulang ke langit? Naik ke punggungku, yuk!'),
      ucap('Bintang Kecil', 'Ken, kalau aku sudah sampai, tunggu dua goyangan, ya!'),
    ],
    misi: 'Bantu Bintang Kecil naik!', hasil: 'Kita sudah di langit!',
    kalimat: 'Bintang Kecil naik ke punggung awan.',
  },
  {
    kata: 'tiup', suku: ['ti', 'up'],
    pembuka: [
      ucap('Awan Kecil', 'Wah, anginnya berhenti. Aku tak bisa maju!'),
      ucap('Bubu', 'Ken, ayo kita tiup awannya ke arah ekor kelinci. Fuuuh!'),
    ],
    misi: 'Dorong awan sampai ke ekor!', hasil: 'Bintang Kecil sampai!',
    kalimat: 'Kita tiup awan pelan-pelan.',
  },
  {
    kata: 'bersinar', suku: ['ber', 'si', 'nar'],
    pembuka: [
      ucap('Bintang Kecil', 'Aku sudah sampai! Ken, kamu bisa melihatku?'),
      ucap('Kiko', 'Masih redup, nih. Aku cuma bisa lihat ujungmu!'),
      ucap('Bubu', 'Ken, ayo bantu Bintang Kecil bersinar lagi!'),
    ],
    misi: 'Bantu Bintang Kecil bersinar!', hasil: 'Bintang Kecil sudah pulang!',
    kalimat: 'Bintang Kecil bersinar lagi!',
  },
] as const

export const aksiBintang = naskah.map(aksi => ({ ...aksi, latar: 'malam' as const }))
export type AksiBintang = typeof aksiBintang[number]

// Koordinat pusat awan dalam persen bidang permainan. Ukuran relatif terhadap
// awan yang dinaiki Bintang Kecil. Peta bisa langsung membuka tiap misi.
const dekatTelinga = { x: 68, y: 25, skala: .58 }
const diBukit = { x: 48, y: 74, skala: 1 }

export function posisiAwan(kata: AksiBintang['kata'], jumlah: number, usaiEja = false) {
  switch (kata) {
    case 'lihat':
      return usaiEja ? dekatTelinga : { ...dekatTelinga, y: 11 }
    case 'tangga':
    case 'puncak':
      return dekatTelinga
    case 'panggil':
      // Bubu melambai pada P–A–N–G. Awan berbalik dan turun pada G–I–L.
      if (jumlah <= 4) return dekatTelinga
      if (jumlah === 5) return { x: 66.5, y: 48, skala: .72 }
      if (jumlah === 6) return { x: 60, y: 61, skala: .88 }
      return diBukit
    case 'naik': {
      const naik = Math.max(0, jumlah - 2)
      return { x: diBukit.x + naik * 6, y: diBukit.y - naik * 4, skala: 1 }
    }
    case 'tiup':
      return { x: 60 + jumlah * 8, y: 66, skala: 1 }
    default:
      return null
  }
}
