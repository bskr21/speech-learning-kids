const kiko = (teks: string) => ({ tokoh: 'Kiko', teks })
const bubu = (teks: string) => ({ tokoh: 'Bubu', teks })

const naskah = [
  {
    kata: 'karcis', suku: ['kar', 'cis'],
    pembuka: [
      bubu('Ken, tadi aku dengar kereta bilang hik! Kereta bisa cegukan, ya?'),
      kiko('Wah, sebentar lagi parade mainan dimulai!'),
      bubu('Yuk, bantu kereta supaya bisa ikut parade!'),
      kiko('Ken, ini karcis kita!'),
    ],
    misi: 'Lubangi enam kotak di karcis!', hasil: 'Karcis kita siap!',
    kalimat: 'Kita punya karcis kereta.',
  },
  {
    kata: 'peron', suku: ['pe', 'ron'],
    pembuka: [bubu('Aku tunggu di peron, ya!')],
    misi: 'Ayo, susul Bubu!', hasil: 'Kereta datang!',
    kalimat: 'Bubu menunggu di peron.',
  },
  {
    kata: 'peluit', suku: ['pe', 'lu', 'it'],
    pembuka: [kiko('Yuk, coba peluit keretanya!')],
    reaksi: [kiko('Lho! Kok bunyinya “Hik”?'), bubu('Wah! Peluitnya cegukan!')],
    misi: 'Apa bunyi peluitnya?', hasil: 'Hik!',
    kalimat: 'Peluit kereta berbunyi “Hik!”',
  },
  {
    kata: 'periksa', suku: ['pe', 'rik', 'sa'],
    pembuka: [kiko('Lihat! Ada yang bergerak di peluit!'), bubu('Yuk, periksa dengan kaca pembesar!')],
    misi: 'Dekatkan kaca pembesar!', hasil: 'Kelihatan!',
    kalimat: 'Kita periksa lubang peluit.',
  },
  {
    kata: 'bulu', suku: ['bu', 'lu'],
    pembuka: [bubu('Lho, itu bulu kecilku!')],
    misi: 'Cari yang menggelitik peluit!', hasil: 'Hik, hik!',
    kalimat: 'Bulu Bubu menggelitik peluit.',
  },
  {
    kata: 'keluarkan', suku: ['ke', 'lu', 'ar', 'kan'],
    pembuka: [kiko('Yuk, keluarkan pelan-pelan.')],
    misi: 'Tarik bulunya dengan lembut!', hasil: 'Hatsyi!',
    kalimat: 'Kita keluarkan bulu dari peluit.',
  },
  {
    kata: 'pasang', suku: ['pa', 'sang'],
    pembuka: [kiko('Hatsyi! Sekarang hidungku geli!'), bubu('Kita pasang bulunya di topimu saja!')],
    misi: 'Selipkan bulu di pita topi!', hasil: 'Topi baru!',
    kalimat: 'Kita pasang bulu di topi Kiko.',
  },
  {
    kata: 'bunyikan', suku: ['bu', 'nyi', 'kan'],
    pembuka: [kiko('Sekarang, bunyikan peluitnya!')],
    misi: 'Tarik tuas peluit!', hasil: 'Tuuut!',
    kalimat: 'Kiko, bunyikan peluit kereta!',
  },
  {
    kata: 'berangkat', suku: ['be', 'rang', 'kat'],
    pembuka: [bubu('Semua siap? Ayo berangkat!')],
    misi: 'Ke parade lewat terowongan!', hasil: 'Kita sampai!',
    kalimat: 'Kereta berangkat ke parade mainan.',
  },
] as const

export const aksiKereta = naskah.map(aksi => ({ ...aksi, latar: 'kereta' as const }))
export type AksiKereta = typeof aksiKereta[number]
