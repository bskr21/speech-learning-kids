import { createServer } from 'node:http'
import { afterAll, beforeAll, expect, it, vi } from 'vitest'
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

const isi = { idAkun: 'uji2', cerita: [3], total: 15000, bulan: 12, audio: false, wali: true }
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

it.each([{ total: 0 }, { bulan: 24 }, { cerita: [3,3] }, { cerita: [1] }, { audio: true }, { wali: false }])(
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
  expect(await (await kirim(kasir, aktif)).json()).toMatchObject({ total: 15000, cerita: [3] })
  const lain = cookie(await kirim('masuk&akun=nama', '', {}))
  expect((await kirim(kasir, lain + '; ' + tanda)).status).toBe(404)
  expect((await kirim(kasir + '&hasil=gagal', aktif, isi)).status).toBe(204)
  expect((await (await kirim('sesi', sesi)).json()).koleksi).toEqual({})
})

it('hanya mengaktifkan audio sesudah simulasi lunas dan menjaga satu proses per akun', async () => {
  const sesi = cookie(await kirim('masuk&akun=kosong', '', {}))
  const mulai = { idAkun: 'uji2', wali: true }
  expect((await kirim('audio', sesi, mulai)).status).toBe(403)
  const barang = { ...isi, audio: true, cerita: [], total: 50000 }
  const pesan = await kirim('pesan', sesi, barang)
  expect(pesan.status).toBe(201)
  const { id } = await pesan.json()
  const bayar = await kirim('kasir&id=' + id + '&hasil=berhasil', sesi + '; ' + cookie(pesan), mulai)
  expect(bayar.status).toBe(204)
  const aktif = sesi + '; ' + bayar.headers.getSetCookie()[0].split(';')[0]
  expect(await (await kirim('sesi', aktif)).json()).toMatchObject({ audio: 'baru', koleksi: {} })
  expect((await kirim('pesan', aktif, barang)).status).toBe(409)
  expect((await kirim('audio', aktif, { ...mulai, wali: false })).status).toBe(403)
  expect((await kirim('audio', aktif, { ...mulai, idAkun: 'uji' })).status).toBe(403)
  const proses = await kirim('audio', aktif, mulai)
  expect(proses.status).toBe(202)
  const tunggu = aktif + '; ' + cookie(proses)
  expect((await kirim('audio', tunggu, mulai)).headers.get('set-cookie')).toBeNull()
  expect((await (await kirim('sesi', tunggu)).json()).audio).toBe('diproses')
  const selesai = aktif + '; uji_audio_uji2=' + (Date.now() - 61000)
  expect((await (await kirim('sesi', selesai)).json()).audio).toBe('siap')
})

const pengaturan = { idAkun: 'uji6', idSapaan: 'contoh', tindakan: 'jeda' }
const hapus = { ...pengaturan, tindakan: 'hapus', konfirmasi: true }
const orderNama = { ...isi, idAkun: 'uji6', audio: true, cerita: [], total: 50000 }

it('menyimpan kedua nama saat jeda dan mengaktifkan kembali tanpa pesanan baru', async () => {
  const sesi = cookie(await kirim('masuk&akun=siap', '', {}))
  const jeda = sesi + '; ' + cookie(await kirim('kelola', sesi, pengaturan))
  expect((await (await kirim('sesi', jeda)).json()).sapaan).toEqual({ id: 'contoh', digunakan: false })
  expect(await (await kirim('kelola', jeda)).json()).toMatchObject({ namaLengkap: 'Kenzra', namaPanggilan: 'Ken' })
  expect((await kirim('pesan', jeda, orderNama)).status).toBe(409)
  const aktif = sesi + '; ' + cookie(await kirim('kelola', jeda, { ...pengaturan, tindakan: 'aktifkan' }))
  expect((await (await kirim('sesi', aktif)).json()).sapaan).toEqual({ id: 'contoh', digunakan: true })
})

it('memerlukan sesi, rekaman siap, pemilik, ID rekaman dan konfirmasi yang benar', async () => {
  const sesi = cookie(await kirim('masuk&akun=siap', '', {}))
  expect((await kirim('kelola', '', hapus)).status).toBe(401)
  expect((await kirim('kelola', sesi + '; uji_audio_uji6=' + Date.now(), hapus)).status).toBe(409)
  expect((await kirim('kelola', sesi, { ...hapus, idAkun: 'uji' })).status).toBe(409)
  expect((await kirim('kelola', sesi, { ...hapus, idSapaan: 'lain' })).status).toBe(409)
  expect((await kirim('kelola', sesi, { ...hapus, konfirmasi: false })).status).toBe(400)
  expect((await kirim('kelola', sesi, { ...hapus, tindakan: 'lain' })).status).toBe(400)
})

it('menghapus hanya sapaan, menjaga cerita dan mensyaratkan pelunasan Rp50.000 untuk membuat lagi', async () => {
  const sesi = cookie(await kirim('masuk&akun=siap', '', {}))
  const idSapaan = String(Date.now() - 61000)
  const selesai = sesi + '; uji_beli_uji6=audio-5; uji_audio_uji6=' + idSapaan
  const hasil = await kirim('kelola', selesai, { ...hapus, idSapaan })
  expect(hasil.status).toBe(204)
  const tanpa = [sesi, ...hasil.headers.getSetCookie().map(c => c.split(';')[0])].join('; ')
  const hak = await (await kirim('sesi', tanpa)).json()
  expect(hak.koleksi).toEqual({ 3: 'aktif', 4: 'aktif', 5: 'aktif' })
  expect(hak.audio).toBeUndefined()
  expect(hak.sapaan).toBeUndefined()
  expect((await kirim('kelola', tanpa)).status).toBe(409)
  expect((await kirim('kelola', tanpa, { ...pengaturan, tindakan: 'aktifkan' })).status).toBe(409)
  expect((await kirim('audio', tanpa, orderNama)).status).toBe(403)
  const pesan = await kirim('pesan', tanpa, orderNama)
  expect(pesan.status).toBe(201)
  const { id } = await pesan.json()
  const lunas = await kirim('kasir&id=' + id + '&hasil=berhasil', tanpa + '; ' + cookie(pesan), orderNama)
  expect(lunas.status).toBe(204)
  expect(lunas.headers.getSetCookie()).toContainEqual(expect.stringMatching(/^uji_audio_uji6=;.*Max-Age=0/))
  const baru = sesi + '; ' + cookie(lunas)
  expect(await (await kirim('sesi', baru)).json()).toMatchObject({ audio: 'baru', koleksi: { 5: 'aktif' } })
  expect((await kirim('kelola', baru, hapus)).status).toBe(409)
})

async function buat() {
  const sesi = cookie(await kirim('masuk&akun=kosong', '', {}))
  const order = await kirim('pesan', sesi, isi)
  const { id } = await order.json()
  const tanda = cookie(order)
  return { id, sesi, tanda, awal: sesi + '; ' + tanda, cek: 'status&id=' + id, kasir: 'kasir&id=' + id + '&hasil=' }
}

function terapkan(sesi: string, res: Response) {
  return [sesi, ...res.headers.getSetCookie().map(c => c.split(';')[0])].join('; ')
}

it('menolak URL palsu, sesi habis, notifikasi akun lain dan akses silang', async () => {
  const { awal, tanda, cek, kasir } = await buat()
  const lain = cookie(await kirim('masuk&akun=satuan', '', {})) + '; ' + tanda
  expect((await kirim(cek, tanda)).status).toBe(401)
  for (const res of [await kirim(cek, lain), await kirim(cek + 'x', awal)]) {
    expect(res.status).toBe(404)
    expect(await res.text()).toBe('')
  }
  expect((await kirim(kasir + 'berhasil', awal, { idAkun: 'uji3' })).status).toBe(403)
  const palsu = await kirim(cek + '&status=berhasil&lunas=1', awal)
  expect(await palsu.json()).toMatchObject({ status: 'menunggu', bisaLanjut: true })
  expect(palsu.headers.get('cache-control')).toBe('no-store')
  expect(palsu.headers.getSetCookie()).toEqual([])
  expect((await (await kirim('sesi', awal)).json()).koleksi).toEqual({})
})

it.each(['berhasil', 'gagal', 'kedaluwarsa', 'dikembalikan'])('menutup kasir sekali dan menjaga status %s saat dibuka ulang', async hasil => {
  const { awal, sesi, id, cek, kasir } = await buat()
  const res = await kirim(kasir + hasil, awal, isi)
  expect(res.status).toBe(204)
  const ulang = terapkan(sesi, res)
  const duplikat = await kirim(kasir + 'berhasil', ulang, isi)
  expect(duplikat.status).toBe(409)
  expect(duplikat.headers.getSetCookie()).toEqual([])
  expect(await (await kirim(cek, ulang)).json()).toMatchObject({ id, status: hasil, bisaLanjut: false, cerita: [3] })
  expect(await (await kirim('sesi', ulang)).json()).toMatchObject({
    pesananTerakhir: id, koleksi: hasil === 'berhasil' ? { 3: 'aktif' } : {},
  })
  const baru = await kirim('pesan', ulang, isi)
  if (hasil === 'berhasil') expect(baru.status).toBe(409)
  else expect((await baru.json()).id).not.toBe(id)
})

it('menunggu notifikasi dengan kasir terkunci dan membuka hak sekali walau tab sudah ditutup', async () => {
  const { awal, sesi, cek, kasir } = await buat()
  const tunggu = terapkan(sesi, await kirim(kasir + 'menunggu', awal, isi))
  expect(await (await kirim(cek, tunggu)).json()).toMatchObject({ status: 'menunggu', bisaLanjut: false })
  expect((await kirim('pesan', tunggu, isi)).status).toBe(412)
  expect((await kirim(kasir + 'berhasil', tunggu, isi)).status).toBe(409)
  expect((await (await kirim('sesi', tunggu)).json()).koleksi).toEqual({})
  const waktu = vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 16000)
  try {
    expect((await (await kirim('sesi', tunggu)).json()).koleksi).toEqual({ 3: 'aktif' })
    expect((await (await kirim(cek, tunggu)).json()).status).toBe('berhasil')
    expect((await kirim('pesan', tunggu, isi)).status).toBe(409)
  } finally { waktu.mockRestore() }
})

it('membatasi riwayat pada akun pemilik dan menyimpan bukti setelah pesanan berikutnya', async () => {
  expect((await kirim('pembelian')).status).toBe(401)
  const { sesi, awal, id, kasir } = await buat()
  const lunas = terapkan(sesi, await kirim(kasir + 'berhasil', awal, isi))
  const kedua = await kirim('pesan', lunas, { ...isi, cerita: [4] })
  const nomor = (await kedua.json()).id
  const dua = sesi + '; ' + cookie(kedua)
  const refund = terapkan(sesi, await kirim('kasir&id=' + nomor + '&hasil=dikembalikan', dua, isi))
  const res = await kirim('pembelian', refund)
  expect(res.headers.get('cache-control')).toBe('no-store')
  const data = await res.json()
  expect(data.idAkun).toBe('uji2')
  expect(data.transaksi).toMatchObject([
    { id: nomor, status: 'dikembalikan', cerita: [4], total: 15000 },
    { id, status: 'berhasil', cerita: [3], total: 15000 },
  ])
  expect(await (await kirim('status&id=' + id, refund)).json()).toMatchObject({
    id, status: 'berhasil', cerita: [3], total: 15000, bisaLanjut: false,
  })
  expect((await kirim('kasir&id=' + id, refund)).status).toBe(404)
  expect(data.transaksi[0].hingga).toBeUndefined()
  expect(data.transaksi[1].hingga).toBeGreaterThan(data.transaksi[1].dibayar)
  const lain = cookie(await kirim('masuk&akun=nama', '', {}))
  expect(await (await kirim('pembelian', lain + '; ' + refund)).json()).toEqual({ idAkun: 'uji4', transaksi: [] })
})

it('mengecek pemilik dan status sebelum memutar ulang tanpa mengubah sapaan', async () => {
  const sesi = cookie(await kirim('masuk&akun=siap', '', {}))
  const data = { idAkun: 'uji6', idSapaan: 'contoh' }
  expect((await kirim('greeting', '', data)).status).toBe(401)
  expect((await kirim('greeting', sesi, { ...data, idAkun: 'uji2' })).status).toBe(409)
  expect((await kirim('greeting', sesi, { ...data, idSapaan: 'lama' })).status).toBe(409)
  for (let i = 0; i < 2; i++) {
    const res = await kirim('greeting', sesi, data)
    expect(await res.json()).toEqual({ ...data, status: 'ready' })
    expect(res.headers.has('set-cookie')).toBe(false)
  }
  const jeda = await kirim('kelola', sesi, { ...data, tindakan: 'jeda' })
  expect(await (await kirim('greeting', sesi + '; ' + cookie(jeda), data)).json()).toEqual({ generic: true })
})
