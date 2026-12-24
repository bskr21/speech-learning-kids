import { rekaman, type Rekaman } from './audio'
import { jedaEjaMs, klip, klipLayangan, klipNaga, type Klip } from '../data/suara'

interface Pesan {
  nama: Klip
  ejaan: boolean
  jeda?: number
  mulai?: () => void
  selesai?: () => void
}

// Simpan hasil dekode per berkas selama sesi permainan.
export class Pemandu {
  laporGagal?: (gagal: boolean) => void
  private rekaman = new Map<string, Promise<AudioBuffer>>()
  private antrean: Pesan[] = []
  private akhirEfek = new WeakMap<AudioContext, number>()
  private sumber?: AudioBufferSourceNode
  private aktif?: Pesan
  private jeda?: ReturnType<typeof setTimeout>

  constructor(private readonly berkas: Rekaman | null = rekaman) {}

  // Waktu efek hanya berlaku di konteks asal. Rotasi bisa mengganti konteks.
  tungguEfek(ctx: AudioContext, akhir: number) {
    this.akhirEfek.set(ctx, Math.max(this.akhirEfek.get(ctx) ?? 0, akhir))
  }

  get berbicara() {
    return this.aktif !== undefined
  }

  get sisaHuruf() {
    return (this.aktif?.ejaan ? 1 : 0) + this.antrean.filter(k => k.ejaan).length
  }

  diam() {
    clearTimeout(this.jeda)
    this.antrean = []
    this.aktif = undefined
    if (this.sumber) {
      this.sumber.onended = null
      if (this.sumber.buffer) this.sumber.stop()
      this.sumber = undefined
    }
  }

  ucap(ctx: AudioContext, ...audio: Klip[]) {
    this.instruksi(ctx, audio)
  }

  instruksi(ctx: AudioContext, audio: Klip[], mulai?: () => void) {
    // Tandai variasi saat frasanya benar-benar berbunyi, sesudah huruf jika benar.
    const frasa = audio.findIndex(nama => nama.length > 1)
    this.tambah(ctx, audio.map((nama, i) => ({
      nama, ejaan: i === 0 && nama.length === 1,
      mulai: i === frasa ? mulai : undefined,
    })))
  }

  baca(ctx: AudioContext, urutan: Klip[], mulai: (i: number) => void, selesai: () => void) {
    this.tambah(ctx, urutan.map((nama, i) => ({
      nama, ejaan: false,
      jeda: i < urutan.length - 1 ? jedaEjaMs : 0,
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
    if (!this.berkas) {
      this.diam()
      return
    }
    const { nama, mulai: tampil, selesai, jeda } = this.aktif
    const sumber = this.sumber = ctx.createBufferSource()
    try {
      const bank = nama in klipNaga ? 'naga' : nama in klipLayangan ? 'layangan' : 'panduan'
      const url = this.berkas[bank]
      let audio = this.rekaman.get(url)
      if (!audio) {
        audio = fetch(url, { signal: AbortSignal.timeout?.(10000) })
          .then(res => {
            if (!res.ok) throw new Error('Audio tidak tersedia')
            return res.arrayBuffer()
          })
          .then(data => ctx.decodeAudioData(data))
          .catch(error => {
            this.rekaman.delete(url)
            throw error
          })
        this.rekaman.set(url, audio)
      }
      const buffer = await audio
      if (this.sumber !== sumber) return
      const [mulai, durasi] = klip[nama]
      if (buffer.duration * 1000 + 30 < mulai + durasi) {
        this.rekaman.delete(url)
        throw new Error('Rekaman terpotong')
      }
      sumber.buffer = buffer
      sumber.connect(ctx.destination)
      sumber.onended = () => {
        if (this.sumber !== sumber) return
        this.sumber = undefined
        if (jeda) this.jeda = setTimeout(() => void this.putar(ctx), jeda)
        else {
          void this.putar(ctx)
          selesai?.()
        }
      }
      // Unduh selama efek berlangsung. Sisakan 50 ms sesudah bunyi terakhir.
      const akhir = this.akhirEfek.get(ctx)
      const waktu = akhir === undefined ? 0 : akhir + 0.05
      const tunggu = waktu - ctx.currentTime
      sumber.start(tunggu > 0 ? waktu : 0, mulai / 1000, durasi / 1000)
      this.laporGagal?.(false)
      if (tampil && tunggu > 0) {
        this.jeda = setTimeout(() => {
          if (this.sumber === sumber) tampil()
        }, Math.ceil(tunggu * 1000))
      } else tampil?.()
    } catch {
      // Jika unduhan gagal, permainan berjalan dan ketukan berikut dapat mencoba lagi.
      if (this.sumber === sumber) {
        this.diam()
        this.laporGagal?.(true)
      }
    }
  }
}
