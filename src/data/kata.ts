export interface Kata {
  kata: string
  gambar: string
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
  { kata: 'bola', gambar: '⚽', level: 1 },
  { kata: 'mata', gambar: '👁️', level: 1 },
  { kata: 'kaki', gambar: '🦶', level: 1 },
  { kata: 'topi', gambar: '🧢', level: 1 },
  { kata: 'buku', gambar: '📖', level: 1 },
  { kata: 'roti', gambar: '🍞', level: 1 },
  { kata: 'sapi', gambar: '🐄', level: 1 },
  { kata: 'bebek', gambar: '🦆', level: 1 },
  { kata: 'ikan', gambar: '🐟', level: 1 },
  { kata: 'apel', gambar: '🍎', level: 1 },
  { kata: 'rumah', gambar: '🏠', level: 2 },
  { kata: 'ibu', gambar: '👩', level: 2 },
  { kata: 'ayah', gambar: '👨', level: 2 },
  { kata: 'kucing', gambar: '🐱', level: 2 },
  { kata: 'burung', gambar: '🐦', level: 2 },
  { kata: 'bunga', gambar: '🌸', level: 2 },
  { kata: 'pohon', gambar: '🌳', level: 2 },
  { kata: 'air', gambar: '💧', level: 2 },
  { kata: 'susu', gambar: '🥛', level: 2 },
  { kata: 'sepatu', gambar: '👟', level: 2 },
  { kata: 'kelinci', gambar: '🐰', level: 3 },
  { kata: 'jerapah', gambar: '🦒', level: 3 },
  { kata: 'sepeda', gambar: '🚲', level: 3 },
  { kata: 'payung', gambar: '☂️', level: 3 },
  { kata: 'pelangi', gambar: '🌈', level: 3 },
  { kata: 'kupu-kupu', gambar: '🦋', level: 3, varian: ['kupu kupu', 'kupukupu'] },
  { kata: 'matahari', gambar: '☀️', level: 3 },
  { kata: 'gajah', gambar: '🐘', level: 3 },
  { kata: 'semangka', gambar: '🍉', level: 3 },
  { kata: 'kereta', gambar: '🚆', level: 3 },
]

export const kataPerLevel = (l: 1 | 2 | 3) => DAFTAR_KATA.filter((k) => k.level === l)
