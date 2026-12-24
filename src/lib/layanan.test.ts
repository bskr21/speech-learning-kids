import { afterEach, expect, it, vi } from 'vitest'
import { isiMasukan, kirimMasukan, keluar, loginGoogle, muatSesi, tujuanMasuk } from './layanan'

afterEach(() => vi.unstubAllGlobals())

it.each([
  ['pulihkan&login=batal', '/orang-tua?pulihkan=1'],
  ['cerita=3&bagian=nama&token=123', '/orang-tua?cerita=3&bagian=nama'],
  ['cerita=5&bagian=pilih', '/orang-tua?cerita=5&bagian=pilih'],
  ['cerita=4&cerita=3&cerita=4&cerita=999&bagian=pilih', '/orang-tua?cerita=3&cerita=4&bagian=pilih'],
  ['cerita=4&audio=1&bagian=pilih', '/orang-tua?cerita=4&audio=1&bagian=pilih'],
  ['bagian=pembelian', '/orang-tua?bagian=pembelian'],
  ['cerita=20&bagian=//example.org&kembali=//example.org', '/orang-tua'],
])('hanya meneruskan tujuan internal %s', (query, hasil) => {
  const params = new URLSearchParams(query)
  expect(tujuanMasuk(params)).toBe(hasil)
  const url = new URL(loginGoogle(params, true), 'https://example.test')
  expect(url.pathname).toBe('/api/auth/google')
  expect(url.searchParams.get('kembali')).toBe(hasil)
  expect(url.searchParams.get('ganti')).toBe('1')
})

const akun = { idAkun: 'a1', email: 'satu@example.test', berlakuHingga: Date.now() + 100000, koleksi: { 3: 'aktif' } }

function balas(res: Response) {
  const fetch = vi.fn().mockResolvedValue(res)
  vi.stubGlobal('fetch', fetch)
  return fetch
}

const muat = () => muatSesi(new AbortController().signal)
it('mengambil hak dari sesi server tanpa mengaktifkan nama atau membawa properti lain', async () => {
  balas(Response.json({ ...akun, status: 'gagal', nama: 'contoh' }))
  expect(await muat()).toEqual(akun)
})

it('mencabut hak jika sesi habis, dan membedakan gangguan server', async () => {
  balas(new Response(null, { status: 401 }))
  expect(await muat()).toEqual({ koleksi: {} })
  balas(Response.json({ ...akun, berlakuHingga: 1 }))
  expect(await muat()).toEqual({ koleksi: {} })
  balas(new Response(null, { status: 503 }))
  await expect(muat()).rejects.toThrow()
})

it.each([{ idAkun: '' }, { koleksi: { 3: true } }, { hakNama: 'ya' }, { berlakuHingga: null }])('menolak sesi rusak %j', async data => {
  balas(Response.json({ ...akun, ...data }))
  await expect(muat()).rejects.toThrow()
})

it('memeriksa balasan keluar', async () => {
  balas(new Response('<html>'))
  await expect(keluar()).rejects.toThrow()
  balas(new Response(null, { status: 204 }))
  await expect(keluar()).resolves.toBeUndefined()
})

function form(data: Record<string, string | undefined>) {
  const f = new FormData()
  for (const [k, v] of Object.entries(data)) if (v !== undefined) f.set(k, v)
  return f
}
const draf = { kategori: 'Ide cerita', komentar: ' Laut ' }

it.each([{ kategori: '' }, { komentar: '  ' }, { komentar: 'a'.repeat(1001) }, { email: 'a@b' }])('memvalidasi masukan %#', data => {
  expect(isiMasukan(form({ ...draf, ...data }))).toBeUndefined()
})

it('hanya mengirim kolom yang diizinkan dan misi milik cerita terpilih', async () => {
  const data = isiMasukan(form({ ...draf, cerita: '2', misi: 'cari', nama: 'contoh' }))!
  const fetch = balas(Response.json({ diterima: true }))
  await kirimMasukan(data, 'coba')
  const [url, init] = fetch.mock.calls[0]
  expect(url).toBe('/api/masukan')
  expect(init.headers['Idempotency-Key']).toBe('coba')
  expect(JSON.parse(init.body)).toEqual({ kategori: 'Ide cerita', komentar: 'Laut', cerita: 2, misi: 'cari' })
  expect(isiMasukan(form({ ...draf, cerita: '2', misi: 'dorong' }))?.misi).toBeUndefined()
})

it.each([new Response('ok'), Response.json({ diterima: false }), Response.json({ diterima: true }, { status: 500 })])('menunggu konfirmasi eksplisit server', async res => {
  balas(res)
  await expect(kirimMasukan(isiMasukan(form(draf))!, 'id')).rejects.toThrow()
})

it('membatasi sesi pada ID dan pilihan penggunaan sapaan yang sudah siap', async () => {
  const sapaan = { id: 'klip-1', digunakan: false, namaLengkap: 'Contoh' }
  balas(Response.json({ ...akun, audio: 'siap', sapaan }))
  expect((await muat()).sapaan).toEqual({ id: 'klip-1', digunakan: false })
  balas(Response.json({ ...akun, audio: 'diproses', sapaan }))
  expect((await muat()).sapaan).toBeUndefined()
})

it.each([null, { id: '', digunakan: false }, { id: '1', digunakan: 'false' }])('menolak pengaturan sapaan rusak %#', async sapaan => {
  balas(Response.json({ ...akun, audio: 'siap', sapaan }))
  await expect(muat()).rejects.toThrow()
})

it('menjaga rilis tamu meskipun opsi layanan pengembangan aktif', async () => {
  try {
    vi.stubEnv('MODE', 'production')
    vi.stubEnv('VITE_API_ORANG_TUA', 'aktif')
    vi.stubEnv('VITE_AUDIO_NAMA', 'aktif')
    vi.resetModules()
    const layanan = await import('./layanan')
    expect(layanan.simulasi).toBe(false)
    expect(layanan.tersedia).toBe(false)
    expect((await import('./audioNama')).layananAudio).toBe(false)
  } finally {
    vi.unstubAllEnvs()
    vi.resetModules()
  }
})
