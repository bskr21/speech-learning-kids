export const dialogLayangan = {
  angin: 'Aduh, Ken! Layangan merahku terbawa angin!',
  tujuanLayang: 'Ayo kita temukan dan terbangkan lagi!',
  rumput: 'Bubu melihat benang merah di rumput!',
  jejak: 'Itu benangnya! Ujungnya menuju pohon jambu.',
  rimbun: 'Ada yang bergerak di balik daun. Apa, ya?',
  ulat: 'Oh, ada ulat di ekornya! Kita bawakan daunnya ke dekat ulat, yuk!',
  daun: 'Daunnya sudah dekat. Ayo, Ulat, pelan-pelan!',
  ranting: 'Ulat sudah aman! Benangnya masih melilit ranting.',
  gulung: 'Benangnya putus! Ayo, ikatkan benang ke layangan!',
  lipat: 'Wah, ekornya masih terlipat. Bantu aku, Ken!',
  langit: 'Anginnya datang! Siap terbang, Ken?',
}

export const aksiLayangan = [
  {
    kata: 'cari', pembuka: ['sapa', 'angin', 'tujuanLayang', 'rumput'], instruksi: 'ketikCari',
    misi: 'Sibak rumputnya!', hasil: 'Benangnya ketemu!',
    suku: ['ca', 'ri'], contoh: 'contohCari', kalimat: 'Kita cari ujung benang di rumput.',
  },
  {
    kata: 'lari', pembuka: ['jejak'], instruksi: 'ketikLari',
    misi: 'Ikuti benang merah!', hasil: 'Kita sampai di pohon jambu!',
    suku: ['la', 'ri'], contoh: 'lariLayang', kalimat: 'Kiko dan Bubu lari mengikuti benang.',
  },
  {
    kata: 'intip', pembuka: ['rimbun'], instruksi: 'intip',
    misi: 'Lihat di balik daun!', hasil: 'Ada ulat kecil!',
    suku: ['in', 'tip'], contoh: 'contohIntip', kalimat: 'Kita intip layangan di balik daun.',
  },
  {
    kata: 'dekat', pembuka: ['ulat'], instruksi: 'dekat',
    misi: 'Bawa daun untuk ulat!', hasil: 'Daun Bubu sudah dekat!',
    suku: ['de', 'kat'], contoh: 'contohDekat', kalimat: 'Bubu terbang dekat ulat kecil.',
  },
  {
    kata: 'jalan', pembuka: ['daun'], instruksi: 'jalan',
    misi: 'Bantu ulat ke daun!', hasil: 'Ulat sudah aman!',
    suku: ['ja', 'lan'], contoh: 'contohJalan', kalimat: 'Ulat kecil jalan ke atas daun.',
  },
  {
    kata: 'lepas', pembuka: ['ranting'], instruksi: 'lepas',
    misi: 'Buka lilitan benang!', hasil: 'Layangan turun!',
    suku: ['le', 'pas'], contoh: 'contohLepas', kalimat: 'Hore! Layangan lepas dari ranting.',
  },
  {
    kata: 'ikat', pembuka: ['gulung'], instruksi: 'ikat',
    misi: 'Ikat benang ke layangan!', hasil: 'Benangnya terikat kuat!',
    suku: ['i', 'kat'], contoh: 'contohIkat', kalimat: 'Kita ikat benang ke layangan merah.',
  },
  {
    kata: 'bentang', pembuka: ['lipat'], instruksi: 'bentang',
    misi: 'Buka ekor layangan!', hasil: 'Siap terbang!',
    suku: ['ben', 'tang'], contoh: 'contohBentang', kalimat: 'Kita bentang ekor layangan bersama.',
  },
  {
    kata: 'terbangkan', pembuka: ['langit'], instruksi: 'terbangkan',
    misi: 'Ayo, tinggi lagi!', hasil: 'Berhasil, Ken! Layangan merah kita terbang tinggi!',
    suku: ['ter', 'bang', 'kan'], contoh: 'contohTerbangkan', kalimat: 'Kita terbangkan layangan merah tinggi sekali!',
  },
] as const

export type AksiLayangan = typeof aksiLayangan[number]
