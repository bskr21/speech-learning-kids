// Nada kayu lembut. Satu konteks per sesi bermain, dibuka oleh ketukan pemain.
const tangga = [392, 440, 523.25, 587.33, 659.25, 784, 880, 1046.5]

export class Nada {
  private audio?: AudioContext

  mainkan(...not: number[]) {
    if (!window.AudioContext) return
    try {
      const ctx = this.audio ??= new AudioContext()
      if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
      not.forEach((n, i) => {
        const waktu = ctx.currentTime + i * 0.125
        const sumber = ctx.createOscillator()
        const volume = ctx.createGain()
        sumber.frequency.value = tangga[n]
        volume.gain.setValueAtTime(0, waktu)
        volume.gain.linearRampToValueAtTime(0.085, waktu + 0.015)
        volume.gain.exponentialRampToValueAtTime(0.0001, waktu + 0.48)
        sumber.connect(volume).connect(ctx.destination)
        sumber.start(waktu)
        sumber.stop(waktu + 0.5)
      })
    } catch { /* Permainan tetap berjalan jika audio diblokir. */ }
  }

  // Kicau pendek dan ketukan kayu ikut memakai pengaturan suara permainan.
  efek(jenis: 'burung' | 'papan' | 'batu') {
    const ctx = this.audio
    if (!ctx || ctx.state !== 'running') return
    const urutan = {
      burung: [[1350, 1970, .12], [1600, 1260, .18]],
      papan: [[220, 95, .09]],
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
    })
  }

  tutup() {
    void this.audio?.close().catch(() => {})
    this.audio = undefined
  }
}
