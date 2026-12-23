// Endpoint khusus pratinjau. Akun dan pesanan contoh tidak memberikan hak nyata.
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { HakKeluarga } from '../../../src/lib/akses'
import { penawaran, rincian } from '../../../src/lib/penawaran.ts'
import { bacaPesanan, barang, baru, bawaan, bukti, simpan } from '../pesanan.ts'
import { statusValid } from '../../../src/lib/statusPesanan.ts'

const contoh: Record<string, HakKeluarga> = {
  aktif: { idAkun: 'uji', audio: 'baru', email: 'satu@example.test', koleksi: Object.fromEntries(penawaran.judul.map(n => [n, 'aktif'])), hakNama: 'aktif' },
  kosong: { idAkun: 'uji2', email: 'dua@example.test', koleksi: {} },
  satuan: { idAkun: 'uji3', email: 'tiga@example.test', koleksi: { 3: 'aktif' } },
  nama: { idAkun: 'uji4', email: 'empat@example.test', koleksi: {}, hakNama: 'aktif' },
  siap: { idAkun: 'uji6', email: 'lima@example.test', koleksi: { 3: 'aktif', 4: 'aktif' }, audio: 'siap' },
  kedaluwarsa: { idAkun: 'uji5', email: 'enam@example.test', koleksi: Object.fromEntries(penawaran.judul.map(n => [n, 'kedaluwarsa'])), hakNama: 'kedaluwarsa' },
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
    const nilaiBaru = nama + '=' + nilai + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + (nilai ? 1800 : 0)
    res.setHeader('Set-Cookie', [...res.getHeader('Set-Cookie') as string[] ?? [], nilaiBaru])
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
  function ambil(kunci: string) {
    return req.headers.cookie?.split(/; */).find(c => c.startsWith(kunci + '='))?.slice(kunci.length + 1)
  }
  const { idAkun } = contoh[akun]
  const pembelian = 'uji_beli_' + idAkun
  const proses = 'uji_audio_' + idAkun
  const kunci = 'uji_pesanan_' + idAkun
  const riwayat = (ambil(kunci) ?? '').split('|').map(bacaPesanan).filter(p => p !== undefined)
  const awal = bawaan(akun, Object.keys(contoh[akun].koleksi).map(Number), !!contoh[akun].audio)
  const transaksi = [...riwayat, ...awal]
  const pesanan = transaksi.at(0)
  function catat(order: NonNullable<typeof pesanan>) {
    const lama = riwayat.filter(p => p.id !== order.id).slice(0, 11)
    cookie(kunci, [order, ...lama].map(simpan).join('|'))
  }
  if (aksi === 'pembelian' && req.method === 'GET') {
    return jawab(200, { idAkun, transaksi: transaksi.map(bukti) })
  }
  const dibeli = (ambil(pembelian) ?? '').split('-').filter(Boolean)
  // Simulasikan notifikasi terlambat tanpa timer klien atau perubahan pada GET.
  const aktif = dibeli.flatMap(item => {
    const [nama, waktu] = item.split('~')
    return !waktu || Date.now() >= Number(waktu) ? [nama] : []
  })
  const koleksi = { ...contoh[akun].koleksi }
  for (const n of penawaran.judul) if (aktif.includes(String(n))) koleksi[n] = 'aktif'
  const hak: HakKeluarga = { ...contoh[akun], koleksi }
  if (aktif.includes('audio')) hak.audio = 'baru'
  // Satu penanda per akun. Jeda mempertahankan ID rekaman dan hak milik.
  const penanda = ambil(proses) ?? 'contoh'
  const id = penanda.replace(/^jeda-/, '')
  const tungguAudio = pesanan?.audio && pesanan.status === 'menunggu' && pesanan.lunasPada
  if (penanda === 'hapus' || tungguAudio) delete hak.audio
  else if (hak.audio && Number(id) > 0) hak.audio = Date.now() - Number(id) >= 60000 ? 'siap' : 'diproses'
  if (hak.audio === 'siap') hak.sapaan = { id, digunakan: penanda === id }
  if (req.method === 'GET' && aksi === 'sesi') return jawab(200, { ...hak, pesananTerakhir: pesanan?.id, berlakuHingga: Number(sesi[2]) })

  if (aksi === 'greeting' && req.method === 'POST') {
    if (!hak.sapaan?.digunakan) return jawab(200, { generic: true })
    const data = await baca(req).catch(() => null)
    if (data?.idAkun !== idAkun || data.idSapaan !== id) return jawab(409)
    return jawab(200, { status: 'ready', idAkun, idSapaan: id })
  }

  if (aksi === 'kelola') {
    if (!hak.sapaan) return jawab(409)
    if (req.method === 'GET') return jawab(200, { idAkun, idSapaan: id, namaLengkap: 'Kenzra', namaPanggilan: 'Ken' })
    if (req.method !== 'POST' || !req.headers['idempotency-key']) return jawab(400)
    const data = await baca(req).catch(() => null)
    if (data?.idAkun !== idAkun || data.idSapaan !== id) return jawab(409)
    if (data.tindakan === 'hapus' && data.konfirmasi === true) {
      cookie(proses, 'hapus')
      cookie(pembelian, dibeli.filter(n => n.split('~')[0] !== 'audio').join('-'))
    } else if (data.tindakan === 'jeda' || data.tindakan === 'aktifkan') {
      cookie(proses, data.tindakan === 'jeda' ? 'jeda-' + id : id)
    } else return jawab(400)
    return jawab(204)
  }

  if (aksi === 'audio' && req.method === 'POST') {
    const data = await baca(req).catch(() => null)
    if (!hak.audio || data?.idAkun !== idAkun || data.wali !== true || !req.headers['idempotency-key']) return jawab(403)
    // Hanya penanda waktu. Simulasi tidak membutuhkan nama anak.
    if (hak.audio === 'baru') cookie(proses, String(Date.now()))
    return jawab(202, { idAkun })
  }

  if (aksi === 'pesan' && req.method === 'POST') {
    if (!req.headers['idempotency-key']) return jawab(400)
    const data = await baca(req).catch(() => null)
    if (data?.wali !== true || !Array.isArray(data.cerita)) return jawab(400)
    const isi = rincian(hak, data.cerita, data.audio === true)
    if (data.idAkun !== idAkun || (!isi.cerita.length && !isi.audio) || data.total !== isi.total ||
        isi.bulan !== data.bulan || isi.audio !== data.audio ||
        JSON.stringify(data.cerita) !== JSON.stringify(isi.cerita)) return jawab(409)
    if (pesanan?.status === 'menunggu') {
      const sama = barang(pesanan).join() === barang(isi).join()
      return jawab(sama && !pesanan.lunasPada ? 200 : 412, { id: pesanan.id, idAkun })
    }
    const order = baru(isi)
    catat(order)
    return jawab(201, { id: order.id, idAkun })
  }
  if (aksi === 'status' && req.method === 'GET') {
    const cocok = transaksi.find(item => item.id === params.get('id'))
    if (!cocok) return jawab(404)
    const { id, status, cerita, audio, bulan, total } = cocok
    return jawab(200, { id, idAkun, status, cerita, audio, bulan, total,
      bisaLanjut: cocok === pesanan && status === 'menunggu' && !cocok.lunasPada })
  }
  if (!pesanan || params.get('id') !== pesanan.id) return jawab(404)
  if (aksi !== 'kasir') return jawab(404)
  if (pesanan.status !== 'menunggu' || pesanan.lunasPada) return jawab(409)
  if (req.method === 'GET') return jawab(200, { ...pesanan, idAkun })
  if (req.method !== 'POST') return jawab(405)
  const data = await baca(req).catch(() => null)
  if (data?.idAkun !== idAkun) return jawab(403)
  const hasil = params.get('hasil')
  if (!statusValid(hasil)) return jawab(400)
  const item = barang(pesanan)
  const sekarang = rincian(hak, pesanan.cerita, pesanan.audio)
  if (barang(sekarang).join() !== item.join()) return jawab(409)
  if (hasil === 'menunggu') pesanan.lunasPada = Date.now() + 15000
  if (hasil === 'berhasil' || hasil === 'menunggu') {
    const tambahan = item.map(n => pesanan.lunasPada ? n + '~' + pesanan.lunasPada : n)
    cookie(pembelian, [...new Set([...dibeli, ...tambahan])].join('-'))
    if (pesanan.audio) cookie(proses, '')
  }
  if (hasil === 'berhasil' || hasil === 'dikembalikan') pesanan.lunasPada = Date.now()
  pesanan.status = hasil
  catat(pesanan)
  jawab(204)
}
