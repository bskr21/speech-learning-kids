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

  tutup() {
    void this.audio?.close().catch(() => {})
    this.audio = undefined
  }
}
