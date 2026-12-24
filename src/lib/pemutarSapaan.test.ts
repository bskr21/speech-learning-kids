import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { batuTidur, layangan, paus } from '../data/cerita'
import type { Akses } from './akses'
import { pemilikSapaan, putarSapaan } from './pemutarSapaan'

const hak: Akses = {
  status: 'siap', idAkun: 'a1', audio: 'siap', koleksi: { 1: 'aktif', 2: 'aktif', 3: 'aktif' },
  sapaan: { id: 's1', digunakan: true },
}
const satu = { idAkun: 'a1', idSapaan: 's1' }
const dua = { idAkun: 'a2', idSapaan: 's2' }
const siap = { ...satu, status: 'ready', audio_url: '/privat/1' }
const urutan: [string, number][] = []
const lanjut = vi.fn()
const permintaan = vi.fn()
const unduh = vi.fn()
const klip = (url: string) => new Response(url, { headers: { 'Content-Type': 'audio/mpeg' } })

class Konteks {
  async resume() {}
  async close() {}
  async decodeAudioData(data: ArrayBuffer) {
    const isi = new TextDecoder().decode(data)
    if (isi === 'rusak') throw new Error()
    return { isi, duration: 5 }
  }
  createGain() { return { gain: {}, connect() {} } }
  createBufferSource() {
    return {
      buffer: { isi: '' }, connect: () => this.createGain(), onended() {},
      start(_: number, offset: number) {
        urutan.push([this.buffer.isi, offset])
        this.onended()
      },
    }
  }
}

beforeEach(() => {
  urutan.length = 0
  vi.stubGlobal('location', { origin: 'https://contoh.test' })
  vi.stubGlobal('AudioContext', Konteks)
  permintaan.mockImplementation(async () => Response.json(siap))
  unduh.mockImplementation(async (url: string) => klip(url))
  vi.stubGlobal('fetch', (url: string, init: RequestInit) =>
    url === '/greeting' ? permintaan(init) : unduh(url, init))
})
afterEach(() => {
  vi.clearAllMocks()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const putar = (pemilik = satu, signal = new AbortController().signal) =>
  putarSapaan(pemilik, paus, true, signal, lanjut)

it.each([batuTidur, layangan])('tidak meminta nama bahkan bagi pemilik audio di $judul', async cerita => {
  await putarSapaan(pemilikSapaan(cerita, hak), cerita, true, new AbortController().signal, lanjut)
  expect(permintaan).not.toHaveBeenCalled()
  expect(urutan).toEqual([[expect.stringContaining('sapaan-netral'), 0]])
  expect(lanjut).toHaveBeenCalledOnce()
})

it('memerlukan hak aktif, sesi berlaku dan ID sapaan yang digunakan', () => {
  expect(pemilikSapaan(paus, hak)).toEqual(satu)
  for (const beda of [
    { koleksi: {} }, { idAkun: undefined }, { berlakuHingga: 1 }, { sapaan: undefined },
    { sapaan: { id: 's1', digunakan: false } }, { audio: 'gagal' }, { audio: 'diproses' },
  ] as const) expect(pemilikSapaan(paus, { ...hak, ...beda })).toBeUndefined()
})

it('memutar klip yang sesuai setiap akun, ulang hanya membaca dengan ID tanpa memicu pembuatan', async () => {
  await putar()
  await putar()
  permintaan.mockResolvedValueOnce(Response.json({ ...siap, ...dua, audio_url: '/privat/2' }))
  await putar(dua)
  expect(permintaan.mock.calls.map(([init]) => JSON.parse(init.body))).toEqual([satu, satu, dua])
  expect(unduh.mock.calls.every(([, init]) => init.cache === 'no-store' && !init.method)).toBe(true)
  expect(urutan.map(([url, mulai]) => mulai ? mulai : url)).toEqual([
    'https://contoh.test/privat/1', 3.88, 'https://contoh.test/privat/1', 3.88,
    'https://contoh.test/privat/2', 3.88,
  ])
})

function cekUmum() {
  expect(urutan).toEqual([[expect.stringContaining('sapaan-netral'), 0], [expect.stringContaining('sapaan.mp3'), 3.88]])
  expect(lanjut).toHaveBeenCalledOnce()
}

it.each([
  { generic: true }, { status: 'pending' }, { status: 'failed' },
  { ...siap, idAkun: 'a2' }, { ...siap, idSapaan: 's2' },
  { ...siap, audio_url: 'https://lain.test/x' }, { ...siap, audio_url: 'data:audio/wav,abc' },
])('kembali ke sapaan umum lalu narasi jika balasan tidak sesuai %#', async data => {
  permintaan.mockResolvedValueOnce(Response.json(data))
  await putar()
  expect(unduh).toHaveBeenCalledTimes(2)
  cekUmum()
})

it('tetap lanjut jika klip tidak dapat didekode', async () => {
  unduh.mockImplementation(async url => klip(url.includes('/privat/') ? 'rusak' : url))
  await putar()
  cekUmum()
})

it('mengabaikan klip yang selesai diunduh sesudah batas waktu', async () => {
  vi.useFakeTimers()
  let selesai!: () => void
  unduh.mockImplementation(async url => url.includes('/privat/')
    ? new Promise(resolve => { selesai = () => resolve(klip(url)) }) : klip(url))
  const main = putar()
  await vi.advanceTimersByTimeAsync(1501)
  await main
  selesai()
  await vi.advanceTimersByTimeAsync(10)
  cekUmum()
})

it('berhenti saat berpindah akun atau meninggalkan permainan', async () => {
  const controller = new AbortController()
  permintaan.mockImplementation(() => {
    controller.abort()
    return Response.json(siap)
  })
  await expect(putar(satu, controller.signal)).rejects.toThrow()
  expect(urutan).toEqual([])
  expect(lanjut).not.toHaveBeenCalled()
})
