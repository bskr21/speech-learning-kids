import { afterEach, expect, it, vi } from 'vitest'
import { loginGoogle } from './layanan'
import { muatPembelian, tanggal } from './pembelian'

const item = { id: 'order-1', cerita: [3], audio: false, total: 15000, status: 'berhasil', dibuat: 1000, dibayar: 2000, hingga: 3000 }
const muat = () => muatPembelian('uji', new AbortController().signal)

function balas(transaksi: unknown, idAkun = 'uji') {
  const fetch = vi.fn().mockResolvedValue(Response.json({ idAkun, transaksi }))
  vi.stubGlobal('fetch', fetch)
  return fetch
}

afterEach(() => vi.unstubAllGlobals())

it('mengembalikan login dan ganti akun ke pembelian tanpa membawa parameter luar', () => {
  const url = loginGoogle(new URLSearchParams('kembali=//example.com&cerita=3'), true, { pembelian: true })
  expect(url).toBe('/api/auth/google?kembali=%2Forang-tua%2Fpembelian&ganti=1')
})

it('mengurutkan terbaru dahulu tanpa menyimpan data transaksi di cache', async () => {
  const kedua = { ...item, id: 'order-2', dibuat: 4000, dibayar: 4000, hingga: undefined, status: 'dikembalikan' }
  const fetch = balas([item, kedua])
  expect(await muat()).toEqual([kedua, item])
  expect(fetch).toHaveBeenCalledWith('/api/pembelian', expect.objectContaining({ cache: 'no-store', redirect: 'error' }))
  expect(tanggal(Date.UTC(2026, 11, 31, 19))).toContain('1 Januari 2027')
})

it('membedakan riwayat kosong, sesi habis, akun berbeda dan gangguan layanan', async () => {
  balas([])
  expect(await muat()).toEqual([])
  balas([item], 'asing')
  expect(await muat()).toBe('sesi')
  vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(new Response(null, { status: 401 }))
    .mockResolvedValueOnce(new Response(null, { status: 503 })))
  expect(await muat()).toBe('sesi')
  await expect(muat()).rejects.toThrow()
})

it.each([{ id: '../' }, { hingga: 10 }, { status: 'menunggu' }, { total: -1 }, { cerita: [3, 3] },
  { cerita: [99] }, { dibayar: null }, { audio: '1' }, { status: 'asing' }, { dibuat: 0 }])(
  'menolak transaksi rusak %#', async data => {
    balas([{ ...item, ...data }])
    await expect(muat()).rejects.toThrow()
  },
)

it('menolak bukti ganda', async () => {
  balas([item, item])
  await expect(muat()).rejects.toThrow()
})
