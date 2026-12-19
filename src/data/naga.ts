const kiko = (teks: string) => ({ tokoh: 'Kiko', teks })
const bubu = (teks: string) => ({ tokoh: 'Bubu', teks })
const naga = (teks: string) => ({ tokoh: 'Naga', teks })

const naskah = [
  {
    kata: 'amplop', suku: ['am', 'plop'],
    pembuka: [
      kiko('Ken, ada amplop basah di kotak pos!'),
      bubu('Waduh, nama di surat ini hilang! Tapi kenapa perangkonya hangat, ya?'),
      kiko('Yuk, cari tahu siapa pemilik amplop ini!'),
    ],
    misi: 'Angkat amplopnya!', hasil: 'Ada cap merah!',
    kalimat: 'Kiko menemukan amplop basah.',
  },
  {
    kata: 'keringkan', suku: ['ke', 'ring', 'kan'],
    pembuka: [kiko('Gambar di capnya masih samar.'), bubu('Kita keringkan dulu, yuk.')],
    misi: 'Bantu Bubu mengepakkan sayap!', hasil: 'Tiga sisik!',
    kalimat: 'Kita keringkan amplop dengan angin.',
  },
  {
    kata: 'cocokkan', suku: ['co', 'cok', 'kan'],
    pembuka: [bubu('Satu, dua, tiga sisik!'), kiko('Ayo cocokkan cap ini dengan peta!')],
    misi: 'Temukan tiga sisik di peta!', hasil: 'Gua Naga!',
    kalimat: 'Kita cocokkan cap dengan gambar di peta.',
  },
  {
    kata: 'teropong', suku: ['te', 'ro', 'pong'],
    pembuka: [kiko('Gua Naga! Tapi letaknya jauh sekali.'), bubu('Coba intip guanya lewat teropong.')],
    misi: 'Lihat lebih dekat!', hasil: 'Asap berbentuk hati!',
    kalimat: 'Lewat teropong, kita melihat asap berbentuk hati.',
  },
  {
    kata: 'penunjuk', suku: ['pe', 'nun', 'juk'],
    pembuka: [bubu('Bagaimana kita sampai ke sana?'), kiko('Itu papan penunjuk ke Gua Naga!')],
    misi: 'Sibakkan daun di depan panah!', hasil: 'Ke kanan!',
    kalimat: 'Papan penunjuk mengarah ke jembatan.',
  },
  {
    kata: 'jembatan', suku: ['jem', 'ba', 'tan'],
    pembuka: [bubu('Ayo lewat jembatan itu.'), kiko('Bantu aku menjaga surat tetap kering di jembatan, ya!')],
    misi: 'Seberangi sungai, Ken!', hasil: 'Suratnya tetap kering!',
    kalimat: 'Kiko membawa surat melewati jembatan.',
  },
  {
    kata: 'ketuklah', suku: ['ke', 'tuk', 'lah'],
    pembuka: [bubu('Ada pintu mungil di gua!'), kiko('Ken, ketuklah pintu kecil itu.')],
    misi: 'Tuk, tuk, tuk!', hasil: 'Halo, Naga!',
    kalimat: 'Ketuklah pintu dengan lembut.',
  },
  {
    kata: 'serahkan', suku: ['se', 'rah', 'kan'],
    pembuka: [naga('Halo! Tiga sisik itu tandaku!'), bubu('Yuk, serahkan suratnya kepada Naga.')],
    misi: 'Antar surat ke tangan Naga!', hasil: 'Undangan pesta!',
    kalimat: 'Kita serahkan surat kepada Naga.',
  },
  {
    kata: 'rayakan', suku: ['ra', 'ya', 'kan'],
    pembuka: [kiko('Ada gambar topi pesta di undanganmu!'), naga('Hari ini ulang tahunku! Yuk, kita rayakan!')],
    misi: 'Bentangkan panggung kertas!', hasil: 'Panggung pesta siap!',
    kalimat: 'Kita rayakan ulang tahun Naga.',
  },
] as const

export const aksiNaga = naskah.map(aksi => ({ ...aksi, latar: 'gua' as const }))
export type AksiNaga = typeof aksiNaga[number]
