import { dialog } from './aksi'

export type Tokoh = 'Kiko' | 'Bubu' | 'Paus Kecil' | 'Ibu Paus'
function ucap(tokoh: Tokoh, teks: string) {
  return { tokoh, teks }
}

export const penutupPaus = [
  ucap('Kiko', 'Berhasil! Paus Kecil sudah bertemu Ibu!'),
  ucap('Paus Kecil', 'Terima kasih! Lagu kita sampai ke Ibu!'),
]

export const aksiPaus = [
  {
    kata: 'dengar', suku: ['de', 'ngar'],
    pembuka: [
      ucap('Kiko', dialog.sapa),
      ucap('Paus Kecil', 'Ibu… Ibu di mana?'),
      ucap('Bubu', 'Itu Paus Kecil! Tadi dia berenang bersama ibunya.'),
      ucap('Kiko', 'Kabutnya tebal sekali. Yuk, kita bantu Paus Kecil menemukan Ibu!'),
      ucap('Bubu', 'Ssst. Coba dengar lagu di balik karang itu.'),
    ],
    misi: 'Cari asal suara!', hasil: 'Itu Paus Kecil!',
    kalimat: 'Aku dengar suara Paus Kecil.',
  },
  {
    kata: 'dayung', suku: ['da', 'yung'],
    pembuka: [ucap('Kiko', 'Dia melambaikan sirip! Ayo, kita dayung perahu ke sana.')],
    misi: 'Dekati Paus Kecil!', hasil: 'Kita sudah dekat!',
    kalimat: 'Kita dayung perahu bersama.',
  },
  {
    kata: 'nyanyi', suku: ['nya', 'nyi'],
    pembuka: [
      ucap('Paus Kecil', 'Biasanya Ibu menjawab laguku. Lalu kami main hujan pelangi.'),
      ucap('Paus Kecil', 'Tapi sekarang… suaraku kecil sekali.'),
      ucap('Bubu', 'Aku temani, ya. Yuk, kita tiru lagunya!'),
    ],
    misi: 'Nyanyikan lagu bersama!', hasil: 'Ada yang menjawab!',
    kalimat: 'Ayo, tiru lagu Paus Kecil!',
  },
  {
    kata: 'tiup', suku: ['ti', 'up'],
    pembuka: [
      ucap('Paus Kecil', 'Itu suara Ibu! Tapi aku tak bisa melihatnya.'),
      ucap('Bubu', 'Ayo kita tiup kabutnya. Fuuuh!'),
    ],
    misi: 'Buka jalan!', hasil: 'Kabutnya hilang!',
    kalimat: 'Kita tiup kabut bersama Bubu.',
  },
  {
    kata: 'kanan', suku: ['ka', 'nan'],
    pembuka: [
      ucap('Kiko', 'Ada dua jalan. Yang mana, ya?'),
      ucap('Bubu', 'Dari mana suara Ibu? Yuk, kita pilih jalan ke sana!'),
    ],
    misi: 'Temukan jalan Ibu!', hasil: 'Di sebelah kanan!',
    kalimat: 'Kita pilih jalan di sebelah kanan.',
  },
  {
    kata: 'belok', suku: ['be', 'lok'],
    pembuka: [ucap('Kiko', 'Lagunya dari kanan! Ayo, belok pelan-pelan.')],
    misi: 'Lewati karang!', hasil: 'Ada gelembung!',
    kalimat: 'Perahu belok ke kanan.',
  },
  {
    kata: 'ikuti', suku: ['i', 'ku', 'ti'],
    pembuka: [
      ucap('Paus Kecil', 'Dua kecil, satu besar. Itu gelembung Ibu!'),
      ucap('Kiko', 'Ayo! Kita ikuti gelembungnya.'),
    ],
    misi: 'Susuri jejak Ibu!', hasil: 'Kita tiba di teluk!',
    kalimat: 'Kita ikuti jejak gelembung.',
  },
  {
    kata: 'panggil', suku: ['pang', 'gil'],
    pembuka: [
      ucap('Bubu', 'Aku di sini, kok. Mau coba nyanyi sendiri?'),
      ucap('Paus Kecil', 'Mau! Bantu aku panggil Ibu, ya!'),
    ],
    misi: 'Panggil Ibu!', hasil: 'Ibu datang!',
    kalimat: 'Paus Kecil, ayo panggil Ibu!',
  },
  {
    kata: 'semprot', suku: ['sem', 'prot'],
    pembuka: [
      ucap('Ibu Paus', 'Ibu dengar lagumu, Sayang!'),
      ucap('Paus Kecil', 'Ibu! Kita main hujan pelangi lagi, yuk!'),
      ucap('Ibu Paus', 'Ayo! Satu, dua, tiga… semprot!'),
    ],
    misi: 'Buat hujan pelangi!', hasil: 'Hujan pelangi!',
    kalimat: 'Semprot airnya tinggi-tinggi!',
  },
] as const

export type AksiPaus = typeof aksiPaus[number]

// Jumlah nada yang sudah dinyanyikan sesudah ketikan ke-n.
export function hitungNada(kata: AksiPaus['kata'], n: number) {
  switch (kata) {
    case 'dengar': return Math.floor(n / 2)
    case 'nyanyi': return Math.max(0, n - 3)
    case 'kanan': return Math.max(0, n - 2)
    case 'panggil': return Math.max(0, n - 4)
    default: return 0
  }
}
