import { paus, type Cerita } from '../data/cerita'
import { aksesCerita, type Akses } from './akses'
import { simulasi } from './layanan'
import contoh from '../assets/sapaan-kustom.mp3'
import netral from '../assets/sapaan-netral.mp3'
import narasiPaus from '../assets/sapaan.mp3'

export type FaseSuara = 'diam' | 'sapaan' | 'narasi'

export function pemilikSapaan(cerita: Cerita, akses: Akses) {
  if (aksesCerita(cerita, akses) !== 'dimiliki' || akses.status !== 'siap' ||
      !akses.idAkun || akses.audio !== 'siap' || !akses.sapaan?.digunakan ||
      (akses.berlakuHingga !== undefined && akses.berlakuHingga <= Date.now())) return
  return { idAkun: akses.idAkun, idSapaan: akses.sapaan.id }
}

type Pemilik = NonNullable<ReturnType<typeof pemilikSapaan>>

async function unduh(ctx: AudioContext, url: string, signal: AbortSignal) {
  const res = await fetch(url, { signal, cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer' })
  if (!res.ok || !res.headers.get('content-type')?.startsWith('audio/')) throw new Error('Klip tidak tersedia')
  return ctx.decodeAudioData(await res.arrayBuffer())
}

async function pribadi(ctx: AudioContext, pemilik: Pemilik, signal: AbortSignal) {
  const res = await fetch(simulasi ? '/api/uji?aksi=greeting' : '/greeting', {
    method: 'POST', cache: 'no-store', redirect: 'error', signal,
    headers: { 'Content-Type': 'application/json', ...(simulasi && { 'X-Simulasi': '1' }) },
    body: JSON.stringify(pemilik),
  })
  if (res.status !== 200) return
  const data = await res.json()
  if (data.status !== 'ready' || data.generic || data.idAkun !== pemilik.idAkun ||
      data.idSapaan !== pemilik.idSapaan) return
  if (simulasi) return unduh(ctx, contoh, signal)
  if (typeof data.audio_url !== 'string' || !data.audio_url) return
  const url = new URL(data.audio_url, location.origin)
  if (url.username || url.password || !['http:', 'https:'].includes(url.protocol)) return
  if (url.origin !== location.origin && (url.protocol !== 'https:' ||
      url.origin !== import.meta.env.VITE_AUDIO_ORIGIN)) return
  const klip = await unduh(ctx, url.href, signal)
  if (klip.duration > 0 && klip.duration <= 12) return klip
}

// Hanya hasil yang siap sebelum batas waktu yang dapat masuk ke antrean suara.
// decodeAudioData sendiri tidak dapat dibatalkan.
async function pilih(ctx: AudioContext, pemilik: Pemilik, signal: AbortSignal) {
  const batas = new AbortController()
  const timer = setTimeout(() => batas.abort(), 1500)
  const batal = AbortSignal.any([signal, batas.signal])
  try {
    return await Promise.race([
      pribadi(ctx, pemilik, batal).catch(() => undefined),
      new Promise<undefined>(resolve => batal.addEventListener('abort', () => resolve(undefined), { once: true })),
    ])
  } finally {
    clearTimeout(timer)
  }
}

function bunyikan(ctx: AudioContext, klip: AudioBuffer, signal: AbortSignal, mulai = 0, volume = 1) {
  const sumber = ctx.createBufferSource()
  sumber.buffer = klip
  const gain = ctx.createGain()
  gain.gain.value = volume
  sumber.connect(gain).connect(ctx.destination)
  return new Promise<void>(resolve => {
    const berhenti = () => resolve()
    signal.addEventListener('abort', berhenti, { once: true })
    sumber.onended = () => {
      signal.removeEventListener('abort', berhenti)
      resolve()
    }
    sumber.start(0, mulai)
  })
}

export async function putarSapaan(pemilik: Pemilik | undefined, cerita: Cerita, pembuka: boolean,
  signal: AbortSignal, lanjut: (fase: 'narasi' | 'diam') => void) {
  signal.throwIfAborted()
  const ctx = new AudioContext()
  const tutup = () => { void ctx.close().catch(() => {}) }
  signal.addEventListener('abort', tutup, { once: true })
  // Peramban bisa menangguhkan AudioContext tanpa menolak resume().
  const batas = AbortSignal.timeout(4000)
  try {
    await Promise.race([
      ctx.resume(),
      new Promise<never>((_, reject) => batas.addEventListener('abort', () => reject(batas.reason), { once: true })),
    ])
    signal.throwIfAborted()
    const muat = (url: string) => unduh(ctx, url, AbortSignal.any([signal, AbortSignal.timeout(4000)])).catch(() => undefined)
    const umum = muat(netral)
    const narasi = cerita === paus && pembuka ? muat(narasiPaus) : undefined
    const nama = pemilik && await pilih(ctx, pemilik, signal)
    const salam = nama ?? await umum
    signal.throwIfAborted()
    if (salam) await bunyikan(ctx, salam, signal, 0, nama && simulasi ? .63 : 1)
    signal.throwIfAborted()
    // Rekaman Paus Kecil juga memuat salam. Masuk di sela hening sebelum “Kabutnya…”.
    const isi = await narasi
    signal.throwIfAborted()
    lanjut(isi ? 'narasi' : 'diam')
    if (isi) await bunyikan(ctx, isi, signal, 3.30)
    if (!salam || (narasi && !isi)) throw new Error('Suara tidak lengkap')
  } finally {
    signal.removeEventListener('abort', tutup)
    if (!signal.aborted) tutup()
  }
}
