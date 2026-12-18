const kiko = (teks: string) => ({ tokoh: 'Kiko', teks })
const bubu = (teks: string) => ({ tokoh: 'Bubu', teks })

const naskah = [
  {
    kata: 'tetes', suku: ['te', 'tes'],
    pembuka: [
      kiko('Aduh, hujan! Konser kebun kita batal, Bubu.'),
      bubu('Ting!'),
      kiko('Ken, dengar! Tadi siapa yang main musik di dalam mangkuk?'),
      bubu('Satu tetes lagi, dong!'),
    ],
    misi: 'Ayo, jatuhkan air dari daun!', hasil: 'Ting!',
    kalimat: 'Satu tetes air berbunyi di mangkuk.',
  },
  {
    kata: 'tampung', suku: ['tam', 'pung'],
    pembuka: [bubu('Ada dua daun lagi!'), kiko('Kita tampung airnya di sini.')],
    misi: 'Geser wadah ke bawah daun!', hasil: 'Airnya tertampung!',
    kalimat: 'Kita tampung air hujan.',
  },
  {
    kata: 'mangkuk', suku: ['mang', 'kuk'],
    pembuka: [bubu('Aku punya tiga mangkuk!')],
    misi: 'Ayo, jajarkan semuanya!', hasil: 'Tiga suara berbeda!',
    kalimat: 'Tiga mangkuk berjajar di bawah daun.',
  },
  {
    kata: 'bedakan', suku: ['be', 'da', 'kan'],
    pembuka: [kiko('Coba bedakan bunyinya, Ken.')],
    misi: 'Perhatikan lingkaran tiap nada!', hasil: 'Ting, tung, tong!',
    kalimat: 'Kita bedakan nada tinggi dan rendah.',
  },
  {
    kata: 'urutkan', suku: ['u', 'rut', 'kan'],
    pembuka: [bubu('Yuk, urutkan dari yang kecil.')],
    misi: 'Dari kecil ke besar!', hasil: 'Sudah berurutan!',
    kalimat: 'Kita urutkan mangkuk dari yang kecil.',
  },
  {
    kata: 'dengarkan', suku: ['de', 'ngar', 'kan'],
    pembuka: [kiko('Sekarang dengarkan lagu hujan!')],
    misi: 'Ikuti irama tiga tetes air!', hasil: 'Hujan bisa bernyanyi!',
    kalimat: 'Dengarkan lagu hujan di kebun.',
  },
  {
    kata: 'gendang', suku: ['gen', 'dang'],
    pembuka: [bubu('Kaleng ini bisa jadi gendang!')],
    misi: 'Ayo, ketuk tutup kaleng!', hasil: 'Dung, dung!',
    kalimat: 'Kiko menabuh gendang dari kaleng.',
  },
  {
    kata: 'goyang', suku: ['go', 'yang'],
    pembuka: [kiko('Bubu, goyang botol bijimu!')],
    misi: 'Ke kiri, ke kanan!', hasil: 'Cek, cek!',
    kalimat: 'Goyang botol berisi biji.',
  },
  {
    kata: 'nyanyikan', suku: ['nya', 'nyi', 'kan'],
    pembuka: [bubu('Ken, ayo nyanyikan lagu hujan!')],
    misi: 'Semua ikut bermain!', hasil: 'La, la, la!',
    kalimat: 'Kita nyanyikan lagu hujan bersama.',
  },
] as const

export const aksiKonser = naskah.map(aksi => ({ ...aksi, latar: 'hujan' as const }))
export type AksiKonser = typeof aksiKonser[number]

// Nomor mangkuk mengikuti ukuran, dari kecil (nada tinggi) ke besar.
export function nadaTetes(kata: AksiKonser['kata'], jumlah: number) {
  if (!jumlah) return null
  if (kata === 'tetes') return jumlah === kata.length ? 0 : null
  if (kata === 'tampung') return 0
  if (kata === 'mangkuk') return jumlah < 4 ? 1 : 2
  if (kata === 'dengarkan') return jumlah % 3 === 0 ? jumlah / 3 - 1 : null
  return (jumlah - 1) % 3
}
