/* Pembungkus Web Speech API (id-ID) dengan deteksi dukungan. */
type SR = {
  lang: string; interimResults: boolean; maxAlternatives: number
  start(): void; stop(): void; abort(): void
  onresult: ((e: any) => void) | null; onerror: ((e: any) => void) | null; onend: (() => void) | null
}
function ctor(): (new () => SR) | null {
  const w = window as any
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
  const r = new C()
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
  return { stop: () => r.abort() }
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
