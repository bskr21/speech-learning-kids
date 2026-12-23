import { afterEach, expect, it, vi } from 'vitest'
import { loginGoogle } from './layanan'
import { namaLokal, ubahNama, validasiNama } from './nama'
import { permintaanAudio } from './audioNama'
import { rincian } from './penawaran'
import { buatPesanan } from './pesanan'

const akun = { status: 'siap', idAkun: 'a', hakNama: 'aktif', koleksi: {} } as const
const lain = { ...akun, idAkun: 'b' }
afterEach(() => vi.unstubAllGlobals())

it('mempertahankan pilihan untuk login tanpa meneruskan nama atau tujuan asing', () => {
  const query = new URLSearchParams('cerita=4&cerita=4&cerita=99&cerita=3&nama=Uji&kembali=//example.org')
  const url = new URL(loginGoogle(query, false, { untukBeli: true }), 'https://example.test')
  expect(url.searchParams.get('kembali')).toBe('/orang-tua/paket?cerita=3&cerita=4')
})

it('menghitung lima cerita dengan hak nama terpisah', () => {
  expect(rincian({ koleksi: {} }, [7,6,5,4,3,3,2,1,0])).toEqual({
    cerita: [3,4,5,6,7], audio: false, bulan: 12, total: 75000,
  })
  expect(rincian(akun, [3,4,5,6,7]).audio).toBe(false)
  expect(rincian({ koleksi: { 3: 'aktif', 4: 'kedaluwarsa' } }, [3,4])).toMatchObject({
    cerita: [4], total: 15000, audio: false,
  })
})

it('menonaktifkan pembuatan pesanan di luar mode simulasi', async () => {
  const fetch = vi.fn()
  vi.stubGlobal('fetch', fetch)
  await expect(buatPesanan('a', rincian(akun,[3]), 'id', new AbortController().signal)).rejects.toThrow()
  expect(fetch).not.toHaveBeenCalled()
})

it.each(['', '   ', 'x'.repeat(17), '<a>', 'A123', 'A\u202eB'])('menolak nama tidak valid %#', teks => {
  expect(validasiNama(teks).salah).toBeTruthy()
})
it('menyimpan perubahan dan menghapus hanya untuk akun aktif yang berhak', () => {
  const data = new Map()
  vi.stubGlobal('localStorage', { getItem: data.get.bind(data), setItem: data.set.bind(data), removeItem: data.delete.bind(data) })
  expect(ubahNama(akun, '  Awan  ')).toBeUndefined()
  expect(namaLokal(akun)).toBe('Awan')
  expect(namaLokal(lain)).toBeUndefined()
  expect(ubahNama(lain, 'A'.repeat(16))).toBeUndefined()
  expect(ubahNama(akun, 'Ayu')).toBeUndefined()
  expect(ubahNama({ ...akun, hakNama: undefined }, 'Ana')).toBeTruthy()
  expect(ubahNama({ ...akun, berlakuHingga: 0 }, null)).toBeTruthy()
  expect(namaLokal(akun)).toBe('Ayu')
  expect(ubahNama(akun, null)).toBeUndefined()
  expect(namaLokal(akun)).toBeUndefined()
  expect(namaLokal(lain)).toBe('A'.repeat(16))
})
it('memberi tahu jika penyimpanan diblokir', () => {
  vi.stubGlobal('localStorage', { setItem() { throw new Error() } })
  expect(ubahNama(akun, 'Awan')).toContain('browser')
})

it('memisahkan harga audio, cerita dan nama di layar', () => {
  expect(rincian(akun, [], true)).toMatchObject({ audio: true, cerita: [], total: 50000 })
  expect(rincian(akun, [3,4], true).total).toBe(80000)
  expect(rincian(akun, [3,4,5,6,7], true).total).toBe(125000)
  expect(rincian({ ...akun, audio: 'diproses' }, [3], true)).toMatchObject({ audio: false, total: 15000 })
  expect(rincian({ ...akun, audio: 'siap' }, [], true).total).toBe(0)
})

it('memerlukan dua nama dan menghapus keduanya dari permintaan simulasi', () => {
  expect(permintaanAudio('a', ' Awan Biru ', ' Awan ', true)).toEqual({ idAkun: 'a', wali: true })
  expect(permintaanAudio('a', ' Awan Biru ', ' Awan ', false)).toEqual({
    idAkun: 'a', wali: true, namaLengkap: 'Awan Biru', namaPanggilan: 'Awan',
  })
  for (const [a,b] of [[' ', 'A'],['A',''],['x'.repeat(81),'A'],['A','x'.repeat(17)],['<a>', 'A']]) {
    expect(() => permintaanAudio('a', a, b, true)).toThrow()
  }
})
