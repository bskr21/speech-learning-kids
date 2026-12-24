import { idValid, rutePesanan } from './statusPesanan'
import { semuaCerita } from '../data/cerita'
import { statusAudio, type HakKeluarga } from './akses'

export const simulasi = import.meta.env.MODE === 'simulasi'
export const tersedia = simulasi || (import.meta.env.MODE === 'development' && import.meta.env.VITE_API_ORANG_TUA === 'aktif')

export function ceritaDariUrl(params: URLSearchParams) {
  const nomor = new Set(params.getAll('cerita'))
  return semuaCerita.filter(c => nomor.has(String(c.nomor)))
}

export function tujuanMasuk(params: URLSearchParams, untukBeli = false) {
  const tujuan = new URLSearchParams()
  if (!untukBeli && params.has('pulihkan')) tujuan.set('pulihkan', '1')
  else for (const c of ceritaDariUrl(params)) tujuan.append('cerita', String(c.nomor))
  if (!tujuan.has('pulihkan') && params.get('audio') === '1') tujuan.set('audio', '1')
  if (untukBeli) return '/orang-tua/paket' + (tujuan.size ? '?' + tujuan : '')
  const bagian = params.get('bagian')
  if (bagian && ['pilih', 'paket', 'nama', 'pembelian'].includes(bagian)) tujuan.set('bagian', bagian)
  return '/orang-tua' + (tujuan.size ? '?' + tujuan : '')
}

export function kembaliKePilihan(params: URLSearchParams) {
  const pilihan = new URLSearchParams(params)
  pilihan.delete('pulihkan')
  pilihan.set('bagian', 'pilih')
  return tujuanMasuk(pilihan)
}

export function pilihanPesanan(isi: { cerita: number[], audio: boolean }) {
  const query = new URLSearchParams()
  for (const id of isi.cerita) query.append('cerita', String(id))
  if (isi.audio) query.set('audio', '1')
  return tujuanMasuk(query, true)
}

export interface TujuanAkun {
  untukBeli?: boolean
  pesanan?: string
  pembelian?: boolean
}

export function loginGoogle(params: URLSearchParams, ganti: boolean, opsi: TujuanAkun = {}) {
  const kembali = idValid(opsi.pesanan) ? rutePesanan + opsi.pesanan
    : opsi.pembelian ? '/orang-tua/pembelian' : tujuanMasuk(params, opsi.untukBeli)
  const tujuan = new URLSearchParams({ kembali })
  if (ganti) tujuan.set('ganti', '1')
  return '/api/auth/google?' + tujuan
}

function hak(value: unknown) {
  return value === 'aktif' || value === 'kedaluwarsa'
}

export async function muatSesi(signal: AbortSignal): Promise<HakKeluarga> {
  const res = await fetch(simulasi ? '/api/uji?aksi=sesi' : '/api/sesi', {
    signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
    cache: 'no-store', redirect: 'error',
  })
  if (res.status === 401) return { koleksi: {} }
  if (!res.ok) throw new Error('Sesi tidak tersedia')
  const { idAkun, email, berlakuHingga, koleksi, hakNama, audio, sapaan, pesananTerakhir } = await res.json()
  if (typeof idAkun !== 'string' || !/^[\w-]{1,128}$/.test(idAkun) ||
    typeof email !== 'string' || !email.includes('@') ||
    !Number.isSafeInteger(berlakuHingga) ||
    !koleksi || typeof koleksi !== 'object' || Array.isArray(koleksi) ||
    (audio !== undefined && !statusAudio.includes(audio)) || !Object.values(koleksi).every(hak) || (hakNama !== undefined && !hak(hakNama))) {
    throw new Error('Data sesi tidak lengkap')
  }
  if (berlakuHingga <= Date.now()) return { koleksi: {} }
  const sesi: HakKeluarga = { idAkun, email, berlakuHingga, koleksi, hakNama, audio }
  if (idValid(pesananTerakhir)) sesi.pesananTerakhir = pesananTerakhir
  if (audio === 'siap' && sapaan !== undefined) {
    if (typeof sapaan?.id !== 'string' || !/^[\w-]{1,128}$/.test(sapaan.id) || typeof sapaan.digunakan !== 'boolean') {
      throw new Error('Status sapaan tidak valid')
    }
    sesi.sapaan = { id: sapaan.id, digunakan: sapaan.digunakan }
  }
  return sesi
}

export async function keluar() {
  const res = await fetch(simulasi ? '/api/uji?aksi=keluar' : '/api/keluar', {
    method: 'POST', headers: simulasi ? { 'X-Simulasi': '1' } : { 'Content-Type': 'application/json' },
    body: '{}', redirect: 'error', signal: AbortSignal.timeout(12000),
  })
  if (res.status !== 204 && res.status !== 401) throw new Error('Gagal keluar')
}

export const kategori = ['Audio', 'Kesulitan kata', 'Masalah teknis', 'Ide cerita']

export function isiMasukan(form: FormData) {
  const baca = (kunci: string) => String(form.get(kunci) ?? '').trim()
  const topik = baca('kategori')
  const komentar = baca('komentar')
  const email = baca('email')
  const cerita = semuaCerita.find(c => String(c.nomor) === baca('cerita'))
  const misi = cerita?.aksi.find(a => a.kata === baca('misi'))
  if (!kategori.includes(topik) || !komentar || komentar.length > 1000 ||
      email.length > 254 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return
  return { kategori: topik, cerita: cerita?.nomor, misi: misi?.kata, komentar, email: email || undefined }
}

export async function kirimMasukan(data: NonNullable<ReturnType<typeof isiMasukan>>, id: string) {
  const res = await fetch(simulasi ? '/api/uji?aksi=masukan' : '/api/masukan', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(12000),
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': id, ...(simulasi && { 'X-Simulasi': '1' }) },
    body: JSON.stringify(simulasi ? { uji: true } : data),
  })
  if (!res.ok || (await res.json()).diterima !== true) throw new Error('Belum diterima')
}
