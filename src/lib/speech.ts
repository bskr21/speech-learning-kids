/* Pembungkus Web Speech API (id-ID) dengan deteksi dukungan. */
type SR = {
  lang: string; interimResults: boolean; maxAlternatives: number
  start(): void; stop(): void; abort(): void
  onresult: ((e: { results: SpeechRecognitionResultList }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}
function ctor(): (new () => SR) | null {
  const w = window as Window & { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}
export const dukungMikrofon = () => typeof window !== 'undefined' && !!ctor()
export const dukungSuara = () => typeof window !== 'undefined' && 'speechSynthesis' in window

export interface Pendengar { stop(): void }

export function dengarkan(
  onHasil: (alternatif: string[]) => void,
  onSelesai: (galat?: string) => void,
): Pendengar | null {
  const C = ctor()
  if (!C) return null
  let r: SR
  try { r = new C() } catch { return null }
  r.lang = 'id-ID'
  r.interimResults = false
  r.maxAlternatives = 5
  let galat: string | undefined
  r.onresult = (e) => {
    const alt: string[] = []
    for (const res of e.results) for (let i = 0; i < res.length; i++) alt.push(res[i].transcript)
    onHasil(alt)
  }
  r.onerror = (e) => { galat = e.error }
  r.onend = () => onSelesai(galat)
  try { r.start() } catch { onSelesai('gagal-mulai'); return null }
  return {
    stop() {
      // Abaikan hasil tertunda sesudah pindah mode, soal, atau halaman.
      r.onresult = r.onerror = r.onend = null
      r.abort()
    },
  }
}

export function ucapkan(teks: string, kecepatan = 0.85) {
  if (!dukungSuara()) return
  const s = window.speechSynthesis
  s.cancel()
  const u = new SpeechSynthesisUtterance(teks)
  u.lang = 'id-ID'
  u.rate = kecepatan
  u.pitch = 1.15
  const v = s.getVoices().find((x) => x.lang.toLowerCase().startsWith('id'))
  if (v) u.voice = v
  s.speak(u)
}
