export interface Kata {
  kata: string
  gambar: string
  kalimat: string
  level: 1 | 2 | 3
  /** varian ucapan yang juga dianggap benar oleh pengenal suara */
  varian?: string[]
}

export const LEVEL: { id: 1 | 2 | 3; nama: string; deskripsi: string }[] = [
  { id: 1, nama: 'Level 1', deskripsi: 'Kata pendek' },
  { id: 2, nama: 'Level 2', deskripsi: 'Kata sehari-hari' },
  { id: 3, nama: 'Level 3', deskripsi: 'Kata lebih panjang' },
]

export const DAFTAR_KATA: Kata[] = [
  { kata: 'bola', kalimat: 'Kiko menendang bola.', gambar: '⚽', level: 1 },
  { kata: 'mata', kalimat: 'Mata Bubu bulat.', gambar: '👁️', level: 1 },
  { kata: 'kaki', kalimat: 'Kaki Kiko kecil.', gambar: '🦶', level: 1 },
  { kata: 'topi', kalimat: 'Topi Kiko merah.', gambar: '🧢', level: 1 },
  { kata: 'buku', kalimat: 'Bubu membaca buku.', gambar: '📖', level: 1 },
  { kata: 'roti', kalimat: 'Kiko membawa roti.', gambar: '🍞', level: 1 },
  { kata: 'sapi', kalimat: 'Sapi makan rumput.', gambar: '🐄', level: 1 },
  { kata: 'bebek', kalimat: 'Bebek berenang di kolam.', gambar: '🦆', level: 1 },
  { kata: 'ikan', kalimat: 'Ikan melompat tinggi.', gambar: '🐟', level: 1 },
  { kata: 'apel', kalimat: 'Apel itu manis.', gambar: '🍎', level: 1 },
  { kata: 'rumah', kalimat: 'Rumah itu dekat.', gambar: '🏠', level: 2 },
  { kata: 'ibu', kalimat: 'Ibu datang ke pesta.', gambar: '👩', level: 2 },
  { kata: 'ayah', kalimat: 'Ayah membawa lentera.', gambar: '👨', level: 2 },
  { kata: 'kucing', kalimat: 'Kucing tidur di kursi.', gambar: '🐱', level: 2 },
  { kata: 'burung', kalimat: 'Burung bernyanyi merdu.', gambar: '🐦', level: 2 },
  { kata: 'bunga', kalimat: 'Bunga mulai mekar.', gambar: '🌸', level: 2 },
  { kata: 'pohon', kalimat: 'Pohon itu rindang.', gambar: '🌳', level: 2 },
  { kata: 'air', kalimat: 'Kiko minum air.', gambar: '💧', level: 2 },
  { kata: 'susu', kalimat: 'Bubu suka susu.', gambar: '🥛', level: 2 },
  { kata: 'sepatu', kalimat: 'Sepatu Kiko biru.', gambar: '👟', level: 2 },
  { kata: 'kelinci', kalimat: 'Kelinci melompat jauh.', gambar: '🐰', level: 3 },
  { kata: 'jerapah', kalimat: 'Leher jerapah panjang.', gambar: '🦒', level: 3 },
  { kata: 'sepeda', kalimat: 'Kiko naik sepeda.', gambar: '🚲', level: 3 },
  { kata: 'payung', kalimat: 'Bubu membuka payung.', gambar: '☂️', level: 3 },
  { kata: 'pelangi', kalimat: 'Pelangi berwarna-warni.', gambar: '🌈', level: 3 },
  { kata: 'kupu-kupu', kalimat: 'Kupu-kupu hinggap di bunga.', gambar: '🦋', level: 3, varian: ['kupu kupu', 'kupukupu'] },
  { kata: 'matahari', kalimat: 'Matahari sudah terbenam.', gambar: '☀️', level: 3 },
  { kata: 'gajah', kalimat: 'Gajah meniup terompet.', gambar: '🐘', level: 3 },
  { kata: 'semangka', kalimat: 'Kiko memotong semangka.', gambar: '🍉', level: 3 },
  { kata: 'kereta', kalimat: 'Kereta membawa teman baru.', gambar: '🚆', level: 3 },
]

export const kataPerLevel = (l: 1 | 2 | 3) => DAFTAR_KATA.filter((k) => k.level === l)
