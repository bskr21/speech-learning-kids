import { afterEach, expect, it, vi } from 'vitest'
import { loginGoogle } from './layanan'
import { bacaStatus } from './pesanan'

const data = { id: 'P_1', idAkun: 'a1', status: 'menunggu', cerita: [3], bulan: 12, audio: false, total: 15000 }
const cek = (id = data.id) => bacaStatus(id, data.idAkun, new AbortController().signal)
afterEach(() => vi.unstubAllGlobals())

it('hanya membaca tujuan pesanan yang valid, tanpa parameter hasil atau redirect', async () => {
  const params = new URLSearchParams('status=berhasil&kembali=//example.org&audio=1')
  const url = new URL(loginGoogle(params, false, { pesanan: data.id }), 'https://example.test')
  expect(url.searchParams.get('kembali')).toBe('/orang-tua/pesanan/P_1')
  const fetch = vi.fn().mockResolvedValue(Response.json({ ...data, email: 'lain', bisaLanjut: true }))
  vi.stubGlobal('fetch', fetch)
  for (const id of ['..', '/', 'A?status=berhasil', 'A#', 'x'.repeat(81)]) {
    expect(await cek(id)).toBe('hilang')
  }
  expect(fetch).not.toHaveBeenCalled()
  const hasil = await cek()
  expect(hasil).toMatchObject({ status: 'menunggu', bisaLanjut: false })
  expect(hasil).not.toHaveProperty('email')
  expect(fetch).toHaveBeenCalledWith('/api/pesanan/P_1', expect.objectContaining({ cache: 'no-store', redirect: 'error' }))
  expect(fetch.mock.calls[0][1].method).toBeUndefined()
})

it.each([{ idAkun: 'a2' }, { id: 'P_2' }])('menyembunyikan respons milik pesanan atau akun lain %#', async beda => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ ...data, ...beda, status: 'berhasil' })))
  expect(await cek()).toBe('hilang')
})

it.each([{ status: 'ok' }, { cerita: [] }, { cerita: [3, 3] }, { cerita: [999] }, { audio: 1 }, { bulan: -2 }, { total: '0' }])(
  'menolak respons tidak valid %#', async beda => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ ...data, ...beda })))
    await expect(cek()).rejects.toThrow()
  },
)

it('membedakan sesi habis dan gangguan tanpa membocorkan keberadaan pesanan', async () => {
  const fetch = vi.fn()
  vi.stubGlobal('fetch', fetch)
  for (const status of [401, 403, 404, 503]) fetch.mockResolvedValueOnce(new Response('rahasia', { status }))
  expect(await cek()).toBe('sesi')
  expect(await cek()).toBe('hilang')
  expect(await cek()).toBe('hilang')
  await expect(cek()).rejects.toThrow()
})
