// Endpoint khusus pratinjau. Akun dan pesanan contoh tidak memberikan hak nyata.
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { HakKeluarga } from '../../../src/lib/akses'
import { penawaran, rincian } from '../../../src/lib/penawaran.ts'

const contoh: Record<string, HakKeluarga> = {
  aktif: { idAkun: 'uji', email: 'satu@example.test', koleksi: Object.fromEntries(penawaran.judul.map(n => [n, 'aktif'])), hakNama: 'aktif' },
  kosong: { idAkun: 'uji2', email: 'dua@example.test', koleksi: {} },
  satuan: { idAkun: 'uji3', email: 'tiga@example.test', koleksi: { 3: 'aktif' } },
  nama: { idAkun: 'uji4', email: 'empat@example.test', koleksi: {}, hakNama: 'aktif' },
  kedaluwarsa: { idAkun: 'uji', email: 'satu@example.test', koleksi: Object.fromEntries(penawaran.judul.map(n => [n, 'kedaluwarsa'])), hakNama: 'kedaluwarsa' },
}

async function baca(req: IncomingMessage & { body?: unknown }) {
  if (req.body && typeof req.body === 'object') return req.body
  let teks = ''
  for await (const bagian of req) {
    teks += bagian
    if (teks.length > 1024) throw new Error()
  }
  return JSON.parse(teks)
}

export default async function uji(req: IncomingMessage, res: ServerResponse) {
  const params = new URL(req.url!, 'http://localhost').searchParams
  const aksi = params.get('aksi')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Content-Type', 'application/json')
  function jawab(status: number, data?: object) {
    res.statusCode = status
    res.end(JSON.stringify(data))
  }
  function cookie(nama: string, nilai: string) {
    res.setHeader('Set-Cookie', nama + '=' + nilai + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + (nilai ? 1800 : 0))
  }
  function atur(akun: string) {
    cookie('uji_rak', akun ? akun + '.' + (Date.now() + 1800000) : '')
  }
  if (req.method === 'POST') {
    if (req.headers['x-simulasi'] !== '1') return jawab(400)
    if (aksi === 'masukan') return jawab(200, { diterima: true })
    if (aksi === 'keluar') {
      atur('')
      return jawab(204)
    }
    if (aksi === 'masuk') {
      const akun = params.get('akun')
      if (!akun || !(Object.hasOwn(contoh, akun) || akun === 'gagal')) return jawab(400)
      atur(akun)
      return jawab(204)
    }
  }
  const sesi = req.headers.cookie?.match(/(?:^|; *)uji_rak=(\w+)\.(\d+)/)
  if (!sesi || Number(sesi[2]) <= Date.now()) return jawab(401)
  const akun = sesi[1]
  if (akun === 'gagal') {
    atur('aktif')
    return jawab(503)
  }
  if (!Object.hasOwn(contoh, akun)) return jawab(401)
  const hak = contoh[akun]
  const { idAkun } = hak
  if (req.method === 'GET' && aksi === 'sesi') return jawab(200, { ...hak, berlakuHingga: Number(sesi[2]) })

  // Simulasi stateless untuk Vite dan Vercel. Satu keranjang tertunda per akun
  // di browser ini. ID stabil juga jika dua klik mencapai server bersamaan.
  const kunci = 'uji_pesanan_' + idAkun
  const tertunda = req.headers.cookie?.split(/; */).find(c => c.startsWith(kunci + '='))?.slice(kunci.length + 1)
  const nomor = (ids: number[]) => 'uji-' + idAkun + '-' + ids.join('-')
  if (aksi === 'pesan' && req.method === 'POST') {
    if (!req.headers['idempotency-key']) return jawab(400)
    const data = await baca(req).catch(() => null)
    if (data?.wali !== true || !Array.isArray(data.cerita)) return jawab(400)
    const isi = rincian(hak, data.cerita)
    if (data.idAkun !== idAkun || !isi.cerita.length || data.total !== isi.total ||
        isi.bulan !== data.bulan || isi.termasukNama !== data.termasukNama ||
        JSON.stringify(data.cerita) !== JSON.stringify(isi.cerita)) return jawab(409)
    const id = nomor(isi.cerita)
    if (tertunda && tertunda !== id) return jawab(412, { id: tertunda, idAkun })
    cookie(kunci, id)
    return jawab(tertunda ? 200 : 201, { id, idAkun })
  }
  if (aksi === 'kasir' && tertunda && params.get('id') === tertunda) {
    const isi = rincian(hak, tertunda.split('-').slice(2).map(Number))
    if (!isi.cerita.length || nomor(isi.cerita) !== tertunda) return jawab(404)
    if (req.method === 'GET') return jawab(200, { ...isi, idAkun })
    if (req.method === 'POST') {
      cookie(kunci, '')
      return jawab(204)
    }
  }
  jawab(404)
}
