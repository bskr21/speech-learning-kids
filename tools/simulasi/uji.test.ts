import { createServer } from 'node:http'
import { afterAll, beforeAll, expect, it } from 'vitest'
import uji from './api/uji'

const server = createServer(uji)
let url: string
beforeAll(async () => {
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
  const alamat = server.address()
  if (!alamat || typeof alamat === 'string') throw new Error()
  url = 'http://127.0.0.1:' + alamat.port + '/api/uji?aksi='
})
afterAll(() => server.close())

const isi = { idAkun: 'uji2', cerita: [3], total: 10000, bulan: 12, termasukNama: false, wali: true }
function kirim(aksi: string, cookie = '', data?: object) {
  return fetch(url + aksi, {
    method: data ? 'POST' : 'GET',
    headers: { cookie, 'X-Simulasi': '1', 'Idempotency-Key': 'percobaan', 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}
function cookie(res: Response) {
  return res.headers.get('set-cookie')!.split(';')[0]
}

it('memerlukan sesi, akun penerima yang benar dan judul yang belum dibeli', async () => {
  expect((await kirim('pesan', '', isi)).status).toBe(401)
  const sesi = cookie(await kirim('masuk&akun=satuan', '', {}))
  expect((await kirim('pesan', sesi, { ...isi, cerita: [4] })).status).toBe(409)
  expect((await kirim('pesan', sesi, { ...isi, idAkun: 'uji3' })).status).toBe(409)
})

it.each([{ total: 0 }, { bulan: 24 }, { cerita: [3,3] }, { cerita: [1] }, { termasukNama: true }, { wali: false }])(
  'menolak perubahan rincian %#', async perubahan => {
    const sesi = cookie(await kirim('masuk&akun=kosong', '', {}))
    expect([400,409]).toContain((await kirim('pesan', sesi, { ...isi, ...perubahan })).status)
  },
)

it('mengembalikan pesanan yang sama, menahan pilihan baru, dan menjaga batas akun', async () => {
  const sesi = cookie(await kirim('masuk&akun=kosong', '', {}))
  const pertama = await kirim('pesan', sesi, isi)
  expect(pertama.status).toBe(201)
  const { id } = await pertama.json()
  const tanda = cookie(pertama)
  const aktif = sesi + '; ' + tanda
  const ulang = await kirim('pesan', aktif, isi)
  expect(ulang.status).toBe(200)
  expect((await ulang.json()).id).toBe(id)
  expect((await kirim('pesan', aktif, { ...isi, cerita: [4] })).status).toBe(412)
  const kasir = 'kasir&id=' + id
  expect(await (await kirim(kasir, aktif)).json()).toMatchObject({ total: 10000, cerita: [3] })
  const lain = cookie(await kirim('masuk&akun=nama', '', {}))
  expect((await kirim(kasir, lain + '; ' + tanda)).status).toBe(404)
  expect((await kirim(kasir, aktif, {})).status).toBe(204)
  expect((await (await kirim('sesi', sesi)).json()).koleksi).toEqual({})
})
