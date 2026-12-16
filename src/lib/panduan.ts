import { klip, type Klip } from '../data/suara'

export function huruf(h: string): h is Klip {
  return h.length === 1 && h in klip
}

const koreksi = [
  ['ituHuruf', 'Wah, itu huruf', 'ayoCari', 'Ayo cari huruf'],
  ['kamuTekan', 'Kamu menekan huruf', 'yukTemukan', 'Yuk, temukan huruf'],
  ['ohItu', 'Oh, itu huruf', 'kitaCari', 'Kita cari huruf'],
  ['kenItu', 'Ken, itu huruf', 'cobaTekan', 'Coba tekan huruf'],
  ['upsPilih', 'Ups, kamu pilih huruf', 'yangDicari', 'Yang kita cari huruf'],
] as const satisfies [Klip, string, Klip, string][]

const pujian = [
  ['mantap', 'Mantap! Sekarang cari huruf'],
  ['betul', 'Betul! Selanjutnya huruf'],
  ['bagusCari', 'Bagus! Yuk, cari huruf'],
  ['hebatLanjut', 'Hebat, Ken! Lanjut ke huruf'],
  ['tepatTekan', 'Tepat sekali! Tekan huruf'],
  ['sipMana', 'Sip! Mana huruf'],
  ['pintarSekarang', 'Pintar! Sekarang huruf'],
  ['kerenTemukan', 'Keren! Yuk, temukan huruf'],
  ['asyikBerikut', 'Asyik! Berikutnya huruf'],
  ['benarCari', 'Benar! Coba cari huruf'],
] as const satisfies [Klip, string][]

// Habiskan satu putaran acak sebelum mengulang. Ketikan cepat bisa
// membatalkan pesan, sehingga pilihan terakhir belum tentu terdengar.
function pengacak<T>(daftar: readonly T[]) {
  let sisa = [...daftar]
  let terakhir: T | undefined
  let terdengar: T | undefined
  return () => {
    const boleh = (item: T) => item !== terakhir && item !== terdengar
    if (!sisa.some(boleh)) sisa = [...daftar]
    const pilihan = sisa.filter(boleh)
    const item = pilihan[Math.floor(Math.random() * pilihan.length)]
    terakhir = item
    sisa.splice(sisa.indexOf(item), 1)
    return { item, mulai: () => { terdengar = item } }
  }
}

export interface Respons {
  audio: Klip[]
  teks: (tampil: (h: string) => string) => string
  mulai?: () => void
}

export class Panduan {
  private salah = pengacak(koreksi)
  private benar = pengacak(pujian)

  ketik(h: Klip, target: string, berikut?: string): Respons {
    if (h !== target && huruf(target)) {
      const { item: [awal, teks, akhir, ajakan], mulai } = this.salah()
      return {
        audio: [awal, h, akhir, target], mulai,
        teks: tampil => `${teks} ${tampil(h)}. ${ajakan} ${tampil(target)}!`,
      }
    }
    if (!berikut || !huruf(berikut)) return { audio: [h], teks: tampil => tampil(h) }
    const { item: [nama, ajakan], mulai } = this.benar()
    return {
      audio: [h, nama, berikut], mulai,
      teks: tampil => `${tampil(h)}! ${ajakan} ${tampil(berikut)}${nama === 'sipMana' ? '?' : '!'}`,
    }
  }
}
