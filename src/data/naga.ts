import type { klipNaga } from './suara'

type SuaraNaga = keyof typeof klipNaga
const kiko = (teks: string, suara?: SuaraNaga) => ({ tokoh: 'Kiko', teks, suara })
const bubu = (teks: string, suara?: SuaraNaga) => ({ tokoh: 'Bubu', teks, suara })
const naga = (teks: string, suara?: SuaraNaga) => ({ tokoh: 'Naga', teks, suara })

const naskah = [
  {
    kata: 'amplop', suku: ['am', 'plop'],
    pembuka: [
      kiko('Ada amplop basah di kotak pos!', 'amplopBasah'),
      bubu('Waduh, nama di surat ini hilang! Tapi kenapa perangkonya hangat, ya?', 'perangko'),
      kiko('Yuk, cari tahu siapa pemilik amplop ini!'),
    ],
    misi: 'Angkat amplopnya!', hasil: 'Ada cap merah!',
    kalimat: 'Kiko menemukan amplop basah.',
  },
  {
    kata: 'keringkan', suku: ['ke', 'ring', 'kan'],
    pembuka: [kiko('Gambar di capnya masih samar.'), bubu('Kita keringkan dulu, yuk.', 'keringkanDulu')],
    misi: 'Bantu Bubu mengepakkan sayap!', hasil: 'Tiga sisik!',
    kalimat: 'Kita keringkan amplop dengan angin.',
  },
  {
    kata: 'cocokkan', suku: ['co', 'cok', 'kan'],
    pembuka: [bubu('Satu, dua, tiga sisik!'), kiko('Ayo cocokkan cap ini dengan peta!', 'cocokkanCap')],
    misi: 'Temukan tiga sisik di peta!', hasil: 'Gua Naga!',
    kalimat: 'Kita cocokkan cap dengan gambar di peta.',
  },
  {
    kata: 'teropong', suku: ['te', 'ro', 'pong'],
    pembuka: [kiko('Gua Naga! Tapi letaknya jauh sekali.'), bubu('Coba intip guanya lewat teropong.', 'intipGua')],
    misi: 'Lihat lebih dekat!', hasil: 'Asap berbentuk hati!',
    kalimat: 'Lewat teropong, kita melihat asap berbentuk hati.',
  },
  {
    kata: 'penunjuk', suku: ['pe', 'nun', 'juk'],
    pembuka: [bubu('Bagaimana kita sampai ke sana?'), kiko('Itu papan penunjuk ke Gua Naga!', 'papanGua')],
    misi: 'Sibakkan daun di depan panah!', hasil: 'Ke kanan!',
    kalimat: 'Papan penunjuk mengarah ke jembatan.',
  },
  {
    kata: 'jembatan', suku: ['jem', 'ba', 'tan'],
    pembuka: [bubu('Ayo lewat jembatan itu.', 'lewatJembatan'), kiko('Bantu aku menjaga surat tetap kering di jembatan, ya!')],
    misi: 'Seberangi sungai!', hasil: 'Suratnya tetap kering!',
    kalimat: 'Kiko membawa surat melewati jembatan.',
  },
  {
    kata: 'ketuklah', suku: ['ke', 'tuk', 'lah'],
    pembuka: [bubu('Ada pintu mungil di gua!'), kiko('Ketuklah pintu kecil itu.', 'pintuKecil')],
    misi: 'Tuk, tuk, tuk!', hasil: 'Halo, Naga!',
    kalimat: 'Ketuklah pintu dengan lembut.',
  },
  {
    kata: 'serahkan', suku: ['se', 'rah', 'kan'],
    pembuka: [naga('Halo! Tiga sisik itu tandaku!'), bubu('Yuk, serahkan suratnya kepada Naga.', 'suratNaga')],
    misi: 'Antar surat ke tangan Naga!', hasil: 'Undangan pesta!',
    kalimat: 'Kita serahkan surat kepada Naga.',
  },
  {
    kata: 'rayakan', suku: ['ra', 'ya', 'kan'],
    pembuka: [kiko('Ada gambar topi pesta di undanganmu!'), naga('Hari ini ulang tahunku! Yuk, kita rayakan!', 'ulangTahun')],
    misi: 'Bentangkan panggung kertas!', hasil: 'Panggung pesta siap!',
    kalimat: 'Kita rayakan ulang tahun Naga.',
  },
] as const

export const aksiNaga = naskah.map(aksi => ({ ...aksi, latar: 'gua' as const }))
export type AksiNaga = typeof aksiNaga[number]
