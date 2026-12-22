// Fixture khusus server pratinjau. Jangan pasang endpoint ini di produksi.
// Hanya menerima pilihan skenario dan tanda uji, tanpa isi formulir.
import type { IncomingMessage, ServerResponse } from 'node:http'

export default function uji(req: IncomingMessage, res: ServerResponse) {
  const params = new URL(req.url!, 'http://localhost').searchParams
  const aksi = params.get('aksi')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Content-Type', 'application/json')
  function jawab(status: number, data?: object) {
    res.statusCode = status
    res.end(JSON.stringify(data))
  }
  function atur(akun: string) {
    const nilai = akun ? akun + '.' + (Date.now() + 1800000) : ''
    res.setHeader('Set-Cookie', 'uji_rak=' + nilai + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + (akun ? 1800 : 0))
  }
  if (req.method === 'GET' && aksi === 'sesi') {
    const sesi = req.headers.cookie?.match(/(?:^|; *)uji_rak=(\w+)\.(\d+)/)
    if (!sesi || Number(sesi[2]) <= Date.now()) return jawab(401)
    const akun = sesi[1]
    if (akun === 'gagal') {
      atur('aktif')
      return jawab(503)
    }
    if (!akun || !['aktif', 'kedaluwarsa', 'satuan', 'kosong'].includes(akun)) return jawab(401)
    if (akun === 'satuan') return jawab(200, {
      idAkun: 'uji3', email: 'tiga@example.test', koleksi: { 3: 'aktif' }, berlakuHingga: Number(sesi[2]),
    })
    const kosong = akun === 'kosong'
    return jawab(200, {
      idAkun: kosong ? 'uji2' : 'uji',
      email: kosong ? 'dua@example.test' : 'satu@example.test',
      koleksi: kosong ? {} : Object.fromEntries([3, 4, 5, 6, 7].map(n => [n, akun])),
      hakNama: kosong ? undefined : akun,
      berlakuHingga: Number(sesi[2]),
    })
  }
  if (req.method !== 'POST' || req.headers['x-simulasi'] !== '1') return jawab(400)
  if (aksi === 'masukan') return jawab(200, { diterima: true })
  if (aksi === 'keluar') atur('')
  else if (aksi === 'masuk') {
    const akun = params.get('akun')
    if (!akun || !['aktif', 'kedaluwarsa', 'satuan', 'kosong', 'gagal'].includes(akun)) return jawab(400)
    atur(akun)
  } else return jawab(404)
  jawab(204)
}
