import { afterEach, expect, it, vi } from 'vitest'
import { aksi } from '../data/aksi'
import { klip, klipUtama, klipLayangan, klipNaga } from '../data/suara'
import { Pemandu } from './pemandu'

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers() })

function pemutar() {
  const putar = vi.fn()
  const stop = vi.fn()
  const buat = vi.fn(() => ({ start: putar, stop, connect: vi.fn(), onended: null as (() => void) | null }))
  const ctx = { createBufferSource: buat, decodeAudioData: async () => ({}) } as unknown as AudioContext
  vi.stubGlobal('fetch', vi.fn(async () => new Response('audio')))
  const lanjut = async () => {
    buat.mock.results.at(-1)?.value.onended?.()
    await Promise.resolve()
  }
  return { p: new Pemandu({ panduan: 'uji-a', layangan: 'uji-b', naga: 'uji-c' }), ctx, putar, stop, lanjut }
}

it('menyediakan klip yang terpisah untuk setiap instruksi dan huruf', () => {
  for (const gerak of aksi) expect(klip).toHaveProperty(gerak.kata)
  for (const huruf of 'abcdefghijklmnopqrstuvwxyz') expect(klip).toHaveProperty(huruf)
  for (const rekaman of [klipUtama, klipLayangan, klipNaga]) {
    let akhir = 0
    for (const [mulai, durasi] of Object.values(rekaman)) {
      expect(mulai).toBeGreaterThanOrEqual(akhir)
      expect(durasi).toBeGreaterThan(0)
      akhir = mulai + durasi
    }
  }
})

it('mengutamakan ejaan saat anak mengetik cepat dan memuji setelah huruf terakhir', async () => {
  const { p, ctx, putar, stop, lanjut } = pemutar()
  p.ucap(ctx, 'sapa', 'dorong')
  await vi.waitFor(() => expect(putar).toHaveBeenCalledOnce())
  p.ucap(ctx, 'p')
  p.ucap(ctx, 'u')
  p.ucap(ctx, 'coba')
  p.ucap(ctx, 's')
  p.ucap(ctx, 'h', 'hore')
  await Promise.resolve()
  expect(stop).toHaveBeenCalledOnce()
  for (let i = 0; i < 5; i++) await lanjut()
  expect(putar.mock.calls.map(([, awal]) => Math.round(awal * 1000))).toEqual(
    [klip.sapa, klip.p, klip.u, klip.s, klip.h, klip.hore].map(([awal]) => awal),
  )
  expect(fetch).toHaveBeenCalledOnce()
  expect(p.berbicara).toBe(false)
})

it('membatalkan suara yang masih dimuat saat keluar atau menjeda', async () => {
  const { p, ctx, putar } = pemutar()
  p.ucap(ctx, 'sapa', 'dorong')
  p.diam()
  p.ucap(ctx, 'lompat')
  await vi.waitFor(() => expect(putar).toHaveBeenCalledOnce())
  expect(putar).toHaveBeenCalledWith(0, klip.lompat[0] / 1000, klip.lompat[1] / 1000)
})

it('melepas antrean ketika rekaman tidak tersedia', async () => {
  const { p, ctx } = pemutar()
  vi.mocked(fetch).mockRejectedValueOnce(new Error('offline'))
  p.ucap(ctx, 'h', 'hore')
  await vi.waitFor(() => expect(p.berbicara).toBe(false))
})

it('mengganti pengingat dengan jawaban benar tanpa membacakan huruf dua kali', async () => {
  const { p, ctx, putar, lanjut } = pemutar()
  p.ucap(ctx, 'd')
  p.ucap(ctx, 'ingat', 'o')
  p.ucap(ctx, 'o', 'semangat')
  await vi.waitFor(() => expect(putar).toHaveBeenCalledOnce())
  await lanjut()
  await lanjut()
  expect(putar.mock.calls.map(([, awal]) => Math.round(awal * 1000))).toEqual(
    [klip.d[0], klip.o[0], klip.semangat[0]],
  )
})

it('menyebut huruf sasaran sesudah pengingat', async () => {
  const { p, ctx, putar, lanjut } = pemutar()
  p.ucap(ctx, 'ingat', 'a')
  await vi.waitFor(() => expect(putar).toHaveBeenCalledOnce())
  await lanjut()
  expect(putar).toHaveBeenLastCalledWith(0, klip.a[0] / 1000, klip.a[1] / 1000)
})

it('menunggu 650 ms antarklip ejaan dan menyelesaikan bacaan sesudah kalimat terakhir', async () => {
  const { p, ctx, putar, lanjut } = pemutar()
  const mulai = vi.fn()
  const selesai = vi.fn()
  p.ucap(ctx, 'a', 'mantap', 't')
  p.ucap(ctx, 't')
  const urutan = ['ikutiAku', 't', 'i', 'u', 'p', 'ti', 'up', 'contohTiup'] as const
  p.baca(ctx, [...urutan], mulai, selesai)
  await vi.waitFor(() => expect(putar).toHaveBeenCalledOnce())
  await lanjut()
  expect(mulai).not.toHaveBeenCalled()
  vi.useFakeTimers()
  for (let i = 0; i < urutan.length; i++) {
    await lanjut()
    if (i > 0) {
      await vi.advanceTimersByTimeAsync(649)
      expect(mulai).toHaveBeenCalledTimes(i)
      await vi.advanceTimersByTimeAsync(1)
    }
    expect(mulai).toHaveBeenLastCalledWith(i)
    expect(selesai).not.toHaveBeenCalled()
  }
  await lanjut()
  expect(selesai).toHaveBeenCalledOnce()
  expect(p.berbicara).toBe(false)
})

it('tidak meneruskan sorotan atau pindah adegan setelah jeda', async () => {
  const { p, ctx, lanjut } = pemutar()
  const mulai = vi.fn()
  const selesai = vi.fn()
  p.baca(ctx, ['do', 'rong'], mulai, selesai)
  await vi.waitFor(() => expect(mulai).toHaveBeenCalledWith(0))
  vi.useFakeTimers()
  await lanjut()
  p.diam()
  await vi.advanceTimersByTimeAsync(700)
  expect(mulai).toHaveBeenCalledOnce()
  expect(selesai).not.toHaveBeenCalled()
})

it('hanya menandai pujian yang sempat diputar setelah hurufnya', async () => {
  const { p, ctx, putar, lanjut } = pemutar()
  const batal = vi.fn()
  const mulai = vi.fn()
  p.instruksi(ctx, ['t', 'mantap', 'i'], batal)
  await vi.waitFor(() => expect(putar).toHaveBeenCalledOnce())
  p.instruksi(ctx, ['i', 'sipMana', 'u'], mulai)
  await lanjut()
  expect(mulai).not.toHaveBeenCalled()
  await lanjut()
  expect(mulai).toHaveBeenCalledOnce()
  expect(batal).not.toHaveBeenCalled()
})

it('memakai dua rekaman sekali saja meski ejaan dan cerita bergantian', async () => {
  const { p, ctx, putar, lanjut } = pemutar()
  p.ucap(ctx, 'ketikCari', 'c', 'ca', 'ri')
  await vi.waitFor(() => expect(putar).toHaveBeenCalledOnce())
  await lanjut()
  await vi.waitFor(() => expect(putar).toHaveBeenCalledTimes(2))
  await lanjut()
  await lanjut()
  expect(fetch).toHaveBeenCalledTimes(2)
  expect(putar.mock.calls.map(([, detik]) => Math.round(detik * 1000))).toEqual(
    [klip.ketikCari, klip.c, klip.ca, klip.ri].map(([mulai]) => mulai),
  )
})

it('melaporkan kegagalan HTTP lalu mengunduh ulang saat panduan diulangi', async () => {
  const { p, ctx, putar } = pemutar()
  const lapor = p.laporGagal = vi.fn()
  vi.mocked(fetch).mockResolvedValueOnce(new Response('', { status: 503 }))
  p.ucap(ctx, 'sapa')
  await vi.waitFor(() => expect(lapor).toHaveBeenCalledWith(true))
  expect(putar).not.toHaveBeenCalled()
  p.ucap(ctx, 'sapa')
  await vi.waitFor(() => expect(lapor).toHaveBeenLastCalledWith(false))
  expect(putar).toHaveBeenCalledOnce()
  expect(fetch).toHaveBeenCalledTimes(2)
})

it('tidak membuat sumber suara atau permintaan saat berkas belum dipasang', () => {
  const { ctx } = pemutar()
  const p = new Pemandu(null)
  p.ucap(ctx, 'sapa')
  expect(p.berbicara).toBe(false)
  expect(ctx.createBufferSource).not.toHaveBeenCalled()
  expect(fetch).not.toHaveBeenCalled()
})

it('menolak potongan di luar rekaman yang terunduh', async () => {
  const { ctx, p, putar } = pemutar()
  const lapor = p.laporGagal = vi.fn()
  vi.spyOn(ctx, 'decodeAudioData').mockResolvedValueOnce({ duration: 1 } as AudioBuffer)
  p.ucap(ctx, 'ikutiAku')
  await vi.waitFor(() => expect(lapor).toHaveBeenCalledWith(true))
  expect(putar).not.toHaveBeenCalled()
  expect(p.berbicara).toBe(false)
  p.ucap(ctx, 'ikutiAku')
  await vi.waitFor(() => expect(putar).toHaveBeenCalledOnce())
  expect(fetch).toHaveBeenCalledTimes(2)
})

it('menunggu efek terpanjang sebelum memulai ejaan dan menampilkan huruf', async () => {
  vi.useFakeTimers()
  const { p, ctx, putar } = pemutar()
  Object.defineProperty(ctx, 'currentTime', { value: 4 })
  p.tungguEfek(ctx, 4.82)
  p.tungguEfek(ctx, 4.16)
  const mulai = vi.fn()
  p.baca(ctx, ['ikutiAku'], mulai, vi.fn())
  await vi.advanceTimersByTimeAsync(1)
  expect(putar.mock.calls[0][0]).toBeCloseTo(4.87)
  await vi.advanceTimersByTimeAsync(850)
  expect(mulai).not.toHaveBeenCalled()
  await vi.advanceTimersByTimeAsync(25)
  expect(mulai).toHaveBeenCalledWith(0)
})

it('membatalkan koreksi selama denting dan tidak membawa jeda ke konteks baru', async () => {
  vi.useFakeTimers()
  const { p, ctx, putar, stop } = pemutar()
  Object.defineProperty(ctx, 'currentTime', { value: 0, enumerable: true })
  p.tungguEfek(ctx, .5)
  const mulai = vi.fn()
  p.instruksi(ctx, ['ituHuruf', 'x'], mulai)
  await vi.advanceTimersByTimeAsync(10)
  expect(putar.mock.calls[0][0]).toBeCloseTo(.55)
  p.diam()
  expect(stop).toHaveBeenCalledOnce()
  p.ucap({ ...ctx }, 'sapa')
  await vi.advanceTimersByTimeAsync(1000)
  expect(mulai).not.toHaveBeenCalled()
  expect(putar.mock.calls[1][0]).toBe(0)
})

it('memuat berkas Naga hanya saat ada dialognya dan memakai ulang untuk kejutan', async () => {
  const { p, ctx, putar, lanjut } = pemutar()
  p.ucap(ctx, 'amplopBasah', 'kejutan', 'menyeberang')
  await vi.waitFor(() => expect(putar).toHaveBeenCalledOnce())
  await lanjut()
  await lanjut()
  await vi.waitFor(() => expect(putar).toHaveBeenCalledTimes(3))
  expect(vi.mocked(fetch).mock.calls.map(([url]) => url)).toEqual(['uji-c', 'uji-a'])
  expect(putar.mock.calls.map(([, offset]) => Math.round(offset * 1000))).toEqual(
    [klip.amplopBasah[0], klip.kejutan[0], klip.menyeberang[0]],
  )
})
