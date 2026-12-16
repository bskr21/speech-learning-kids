import rekaman from '../data/dayyana.mp3'
import { klip, type Klip } from '../data/suara'

interface Pesan {
  nama: Klip
  ejaan: boolean
  mulai?: () => void
  selesai?: () => void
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

  get sisaHuruf() {
    return (this.aktif?.ejaan ? 1 : 0) + this.antrean.filter(k => k.ejaan).length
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
    // Hanya huruf yang sudah diketik yang tetap dibaca saat mengetik cepat.
    this.tambah(ctx, pesan.map((nama, i) => ({ nama, ejaan: i === 0 && nama.length === 1 })))
  }

  baca(ctx: AudioContext, urutan: Klip[], mulai: (i: number) => void, selesai: () => void) {
    this.tambah(ctx, urutan.map((nama, i) => ({
      nama, ejaan: false,
      mulai: () => mulai(i),
      selesai: i === urutan.length - 1 ? selesai : undefined,
    })))
  }

  private tambah(ctx: AudioContext, pesan: Pesan[]) {
    // Huruf yang benar tetap terdengar berurutan. Ketikan baru boleh
    // memotong instruksi atau semangat yang sudah tidak relevan.
    if (this.aktif?.ejaan) {
      this.antrean = this.antrean.filter(k => k.ejaan)
    } else {
      this.diam()
    }
    this.antrean.push(...pesan)
    if (!this.aktif) void this.putar(ctx)
  }

  private async putar(ctx: AudioContext) {
    this.aktif = this.antrean.shift()
    if (!this.aktif) return
    const { nama, mulai: tampil, selesai } = this.aktif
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
        if (this.sumber !== sumber) return
        this.sumber = undefined
        void this.putar(ctx)
        selesai?.()
      }
      const [mulai, durasi] = klip[nama]
      sumber.start(0, mulai / 1000, durasi / 1000)
      tampil?.()
    } catch {
      // Jika unduhan gagal, permainan berjalan dan ketukan berikut dapat mencoba lagi.
      if (this.sumber === sumber) this.diam()
    }
  }
}
