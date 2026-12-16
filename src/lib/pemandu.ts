import rekaman from '../data/dayyana.mp3'
import { klip, type Klip } from '../data/suara'

interface Pesan {
  nama: Klip
  ejaan: boolean
}

// Satu rekaman lokal untuk seluruh jalur agar tiap ketikan tidak perlu jaringan.
export class Pemandu {
  private rekaman?: Promise<AudioBuffer>
  private antrean: Pesan[] = []
  private sumber?: AudioBufferSourceNode
  private aktif?: Pesan

  get berbicara() {
    return this.aktif !== undefined
  }

  diam() {
    this.antrean = []
    this.aktif = undefined
    if (this.sumber) {
      this.sumber.onended = null
      if (this.sumber.buffer) this.sumber.stop()
      this.sumber = undefined
    }
  }

  ucap(ctx: AudioContext, ...pesan: Klip[]) {
    // Huruf yang benar tetap terdengar berurutan. Ketikan baru boleh
    // memotong instruksi atau semangat yang sudah tidak relevan.
    if (this.aktif?.ejaan) {
      this.antrean = this.antrean.filter(k => k.ejaan)
    } else {
      this.diam()
    }
    // Huruf yang mengikuti pengingat ikut dibatalkan saat anak sudah menjawab.
    this.antrean.push(...pesan.map((nama, i) => ({ nama, ejaan: i === 0 && nama.length === 1 })))
    if (!this.aktif) void this.putar(ctx)
  }

  private async putar(ctx: AudioContext) {
    this.aktif = this.antrean.shift()
    if (!this.aktif) return
    const { nama } = this.aktif
    const sumber = this.sumber = ctx.createBufferSource()
    try {
      this.rekaman ??= fetch(rekaman)
        .then(res => res.arrayBuffer())
        .then(data => ctx.decodeAudioData(data))
        .catch(error => {
          this.rekaman = undefined
          throw error
        })
      const buffer = await this.rekaman
      if (this.sumber !== sumber) return
      sumber.buffer = buffer
      sumber.connect(ctx.destination)
      sumber.onended = () => {
        this.sumber = undefined
        void this.putar(ctx)
      }
      const [mulai, durasi] = klip[nama]
      sumber.start(0, mulai / 1000, durasi / 1000)
    } catch {
      // Jika unduhan gagal, permainan berjalan dan ketukan berikut dapat mencoba lagi.
      if (this.sumber === sumber) this.diam()
    }
  }
}
