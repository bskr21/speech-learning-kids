import type { Klip } from '../data/suara'
import { Panduan, type Respons } from './panduan'
import { Pemandu } from './pemandu'

// Nada kayu lembut. Satu konteks per sesi bermain, dibuka oleh ketukan pemain.
const tangga = [392, 440, 523.25, 587.33, 659.25, 784, 880, 1046.5]

export class Nada {
  private audio?: AudioContext
  readonly panduan = new Panduan()
  readonly pemandu = new Pemandu()

  private buka() {
    if (!window.AudioContext) return
    try {
      const ctx = this.audio ??= new AudioContext()
      if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
      return ctx
    } catch { return }
  }

  ucap(...pesan: Klip[]) {
    const ctx = this.buka()
    if (ctx) this.pemandu.ucap(ctx, ...pesan)
    else this.pemandu.laporGagal?.(true)
  }

  tanggapi(respons: Respons) {
    const ctx = this.buka()
    if (ctx) this.pemandu.instruksi(ctx, respons.audio, respons.mulai)
    else this.pemandu.laporGagal?.(true)
  }

  baca(urutan: Klip[], mulai: (i: number) => void, selesai: () => void) {
    const ctx = this.buka()
    if (ctx) this.pemandu.baca(ctx, urutan, mulai, selesai)
    else this.pemandu.laporGagal?.(true)
  }

  mainkan(...not: number[]) {
    const ctx = this.buka()
    if (!ctx) return
    try {
      not.forEach((n, i) => {
        const waktu = ctx.currentTime + i * 0.125
        const sumber = ctx.createOscillator()
        const volume = ctx.createGain()
        sumber.frequency.value = tangga[n]
        volume.gain.setValueAtTime(0, waktu)
        volume.gain.linearRampToValueAtTime(this.pemandu.berbicara ? .028 : .085, waktu + .015)
        volume.gain.exponentialRampToValueAtTime(0.0001, waktu + 0.48)
        sumber.connect(volume).connect(ctx.destination)
        sumber.start(waktu)
        sumber.stop(waktu + 0.5)
        if (!this.pemandu.berbicara) this.pemandu.tungguEfek(ctx, waktu + 0.5)
      })
    } catch { /* Permainan tetap berjalan jika audio diblokir. */ }
  }

  konser(mangkuk: number, gendang = false, botol = false, duet = false) {
    const not = [5, 4, 2][mangkuk]
    this.mainkan(not)
    const ctx = this.audio
    if (!ctx) return
    const t = ctx.currentTime
    if (gendang) this.efek('papan')
    if (botol) {
      // Butiran pendek dari biji yang menyentuh dinding botol.
      const biji = ctx.createBuffer(1, Math.floor(ctx.sampleRate * .09), ctx.sampleRate)
      const data = biji.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() - .5) * .085 * (1 - i / data.length) ** 2
      }
      for (const jeda of [0, .082]) {
        const sumber = ctx.createBufferSource()
        sumber.buffer = biji
        sumber.connect(ctx.destination)
        sumber.start(t + jeda)
      }
    }
    if (duet) {
      for (const bagi of [2, 4]) {
        const suara = ctx.createOscillator()
        const volume = ctx.createGain()
        suara.type = 'triangle'
        suara.frequency.value = tangga[not] / bagi
        volume.gain.setValueAtTime(0, t)
        volume.gain.linearRampToValueAtTime(.052, t + .06)
        volume.gain.linearRampToValueAtTime(0, t + .32)
        suara.connect(volume).connect(ctx.destination)
        suara.start(t)
        suara.stop(t + .33)
      }
    }
  }

  peluit(cegukan: boolean) {
    const ctx = this.buka()
    if (!ctx) return
    const t = ctx.currentTime
    const panjang = cegukan ? .16 : .82
    this.pemandu.tungguEfek(ctx, t + panjang)
    for (const hz of cegukan ? [380] : [523, 659]) {
      const pipa = ctx.createOscillator()
      const volume = ctx.createGain()
      pipa.type = 'triangle'
      pipa.frequency.setValueAtTime(hz * .85, t)
      pipa.frequency.exponentialRampToValueAtTime(cegukan ? 880 : hz, t + .09)
      pipa.frequency.exponentialRampToValueAtTime(cegukan ? 260 : hz * .96, t + panjang)
      volume.gain.setValueAtTime(0, t)
      volume.gain.linearRampToValueAtTime(.065, t + .025)
      volume.gain.setValueAtTime(.065, t + panjang * .7)
      volume.gain.linearRampToValueAtTime(0, t + panjang)
      pipa.connect(volume).connect(ctx.destination)
      pipa.start(t)
      pipa.stop(t + panjang)
    }
  }

  // Dua panggilan pendek dan satu panjang. Ibu menjawab satu oktaf di bawah.
  paus(indeks: number, ibu: boolean, tunda = 0) {
    const ctx = this.buka()
    if (!ctx) return
    const t = ctx.currentTime + tunda
    const durasi = indeks === 2 ? .85 : .28
    this.pemandu.tungguEfek(ctx, t + durasi)
    const hz = [392, 493.88, 440][indeks] / (ibu ? 2 : 1)
    const nada = ctx.createOscillator()
    const volume = ctx.createGain()
    nada.frequency.setValueAtTime(hz * .93, t)
    nada.frequency.linearRampToValueAtTime(hz, t + .09)
    nada.frequency.exponentialRampToValueAtTime(hz * .96, t + durasi)
    volume.gain.setValueAtTime(0, t)
    volume.gain.linearRampToValueAtTime(.09, t + .07)
    volume.gain.linearRampToValueAtTime(0, t + durasi)
    nada.connect(volume).connect(ctx.destination)
    nada.start(t)
    nada.stop(t + durasi)
  }

  laguPaus(ibu: boolean, tunda = 0) {
    for (let i = 0; i < 3; i++) this.paus(i, ibu, tunda + i * .35)
  }

  // Kicau pendek dan ketukan kayu ikut memakai pengaturan suara permainan.
  efek(jenis: 'burung' | 'papan' | 'batu' | 'tepuk') {
    const ctx = jenis === 'papan' ? this.buka() : this.audio
    if (!ctx || ctx.state === 'closed') return
    const urutan = {
      burung: [[1350, 1970, .12], [1600, 1260, .18]],
      papan: [[220, 95, .09]],
      tepuk: [[465, 180, .06], [540, 206, .06]],
      batu: [[105, 65, .22], [90, 55, .24], [75, 48, .32]],
    }
    urutan[jenis].forEach(([dari, ke, durasi], i) => {
      const mulai = ctx.currentTime + i * .18
      const osilator = ctx.createOscillator()
      const gain = ctx.createGain()
      osilator.type = jenis === 'burung' ? 'sine' : 'triangle'
      osilator.frequency.setValueAtTime(dari, mulai)
      osilator.frequency.exponentialRampToValueAtTime(ke, mulai + durasi)
      gain.gain.setValueAtTime(0, mulai)
      gain.gain.linearRampToValueAtTime(jenis === 'burung' ? .018 : .09, mulai + .02)
      gain.gain.exponentialRampToValueAtTime(.0001, mulai + durasi)
      osilator.connect(gain).connect(ctx.destination)
      osilator.start(mulai)
      osilator.stop(mulai + durasi)
      if (jenis === 'papan') this.pemandu.tungguEfek(ctx, mulai + durasi)
    })
  }

  musik(perayaan = false) {
    const ctx = this.buka()
    if (!ctx) return
    const keluaran = ctx.createGain()
    keluaran.connect(ctx.destination)
    // Dua birama melodi pentatonik dan bas bergantian pada 120 BPM.
    const melodi = perayaan
      ? [5, 5, 7, 5, 4, 2, 3, 4, 5, -1, 4, 3, 2, -1, 0, 1,
         2, 4, 5, 7, 6, 5, 4, 2, 3, 4, 3, 1, 2, -1, 4, -1]
      : [2, 4, 5, 4, 3, -1, 2, 3, 4, 5, 7, 5, 4, -1, 3, 1]
    const bas = perayaan ? [2, 0, 2, 0, 1, 4, 1, 0, 2, 0, 1, 4, 0, 3, 2, 0] : [2, 0, 3, 1, 2, 4, 0, 0]
    let langkah = 0
    const petik = (hz: number, waktu: number, volume: number) => {
      const nada = ctx.createOscillator()
      const amplop = ctx.createGain()
      nada.frequency.value = hz
      nada.type = 'triangle'
      amplop.gain.setValueAtTime(0, waktu)
      amplop.gain.linearRampToValueAtTime(volume, waktu + .012)
      amplop.gain.exponentialRampToValueAtTime(.0001, waktu + .36)
      nada.connect(amplop).connect(keluaran)
      nada.start(waktu)
      nada.stop(waktu + .38)
    }
    const ketuk = () => {
      if (ctx.state !== 'running') return
      const t = ctx.currentTime
      keluaran.gain.setTargetAtTime(this.pemandu.berbicara ? .025 : .07, t, .035)
      petik(tangga[bas[langkah / 2]] / 4, t, 1)
      petik(tangga[melodi[langkah]], t, .8)
      const sela = melodi[langkah + 1]
      if (sela >= 0) petik(tangga[sela], t + .25, .55)
      // Akor pendek di sela ketukan untuk mengiringi langkah tari.
      if (perayaan) {
        const akor = [[2, 4, 5], [1, 2, 4], [2, 4, 5], [0, 1, 3]][Math.floor(langkah / 8)]
        for (const n of akor) petik(tangga[n] / 2, t + .25, .35)
      }
      langkah = (langkah + 2) % melodi.length
    }
    keluaran.gain.value = .025
    ketuk()
    const timer = window.setInterval(ketuk, 500)
    return () => {
      window.clearInterval(timer)
      keluaran.disconnect()
    }
  }

  tutup() {
    this.pemandu.diam()
    void this.audio?.close().catch(() => {})
    this.audio = undefined
  }
}
