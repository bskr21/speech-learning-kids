import { cerita as sampul } from './DaftarSampul'
import { tanggal, type Transaksi } from '../lib/pembelian'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { semuaCerita, type Cerita } from '../data/cerita'
import { aksesCerita, bisaMain, type HakKeluarga } from '../lib/akses'
import { simulasi, ceritaDariUrl, tujuanMasuk } from '../lib/layanan'
import { penawaran, rupiah } from '../lib/penawaran'
import { labelMain, progresLokal, ruteLanjut } from '../lib/progres'

type Akun = HakKeluarga & { status: 'siap' }

export function Mainkan({ cerita, akun, hingga }: { cerita: Cerita, akun?: string, hingga?: number }) {
  const progres = progresLokal(cerita, akun)
  const label = labelMain(progres)
  const cover = sampul.find(c => c.main === cerita)
  return <Link className="main-langsung" to={ruteLanjut(cerita, progres)}>
    <div className="flex flex-1 items-center gap-3">
      {cover && <svg className="w-14 shrink-0 rounded-xl" aria-hidden="true" viewBox="0 0 260 240" style={{ background: cover.langit }}><cover.Gambar /></svg>}
      <div>
        <strong>{cerita.judul}</strong>
        {hingga && <p className="text-sm">Aktif sampai {tanggal(hingga)}</p>}
      </div>
    </div>
    <span><span aria-hidden="true">▶</span> {label}</span>
  </Link>
}

export function Pembelian({ akses, transaksi = [] }: { akses: Akun, transaksi?: Transaksi[] }) {
  if (!akses.email) return <p>Masuk dengan akun Google yang dipakai saat membeli untuk melihat cerita Anda.</p>
  const dibeli = semuaCerita.filter(c => {
    const hak = aksesCerita(c, akses)
    return hak === 'dimiliki' || hak === 'kedaluwarsa'
  })
  if (!dibeli.length) return <p>Belum ada cerita aktif di akun ini.</p>

  return <ul className="daftar-beli">{dibeli.map(c => {
    const hingga = transaksi.find(t => t.status === 'berhasil' && t.cerita.includes(c.nomor))?.hingga
    return <li key={c.nomor}>
      {bisaMain(c, akses) ? <Mainkan cerita={c} akun={akses.idAkun} hingga={hingga} /> :
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-2">
          <strong>{c.judul}</strong><span>Masa main habis{hingga && ' · ' + tanggal(hingga)}</span>
        </div>}
    </li>
  })}</ul>
}

export function PilihCerita({ akses }: { akses: Akun }) {
  const [params, setParams] = useSearchParams()
  const { key } = useLocation()
  const diminta = ceritaDariUrl(params)
  const pilihan = semuaCerita.filter(c => !bisaMain(c, akses))
  const terpilih = pilihan.filter(c => diminta.includes(c))
  const terbuka = diminta.filter(c => bisaMain(c, akses))

  function pilih(cerita: Cerita, centang: boolean) {
    const baru = new URLSearchParams(params)
    baru.delete('pulihkan')
    baru.set('bagian', 'pilih')
    baru.delete('cerita')
    for (const c of pilihan) {
      if (c === cerita ? centang : terpilih.includes(c)) baru.append('cerita', String(c.nomor))
    }
    setParams(baru, { replace: true, preventScrollReset: true })
  }

  return <>
    {terbuka.map(c => <Mainkan key={c.nomor} cerita={c} akun={akses.idAkun} />)}
    {!pilihan.length ? <p>Semua cerita sudah bisa dimainkan.</p> : <>
      <fieldset>
        <legend className="mb-2">Centang satu atau beberapa judul. <strong>{rupiah(penawaran.hargaSatuan)} per cerita</strong>{simulasi ? ` untuk ${penawaran.bulan} bulan.` : '. Pembayaran segera tersedia.'}</legend>
        {pilihan.map(c => <label key={c.nomor} className="pilih-judul">
          <input type="checkbox" name="judul" value={c.nomor} checked={terpilih.includes(c)}
            onChange={e => pilih(c, e.currentTarget.checked)} />
          {c.judul}
        </label>)}
      </fieldset>
      <p className="font-extrabold" role="status">{terpilih.length ? terpilih.length + ' cerita dipilih · ' + rupiah(terpilih.length * penawaran.hargaSatuan) : 'Belum ada cerita yang dipilih'}</p>
      {terpilih.length > 0 && <ul className="divide-y divide-tinta/20 rounded-xl bg-krem px-3">
        {terpilih.map(c => <li key={c.nomor} className="py-3">
          <strong>{c.judul} · {c.aksi.length} misi</strong>
          <p>{c.tujuan}</p>
          {aksesCerita(c, akses) === 'kedaluwarsa' && <p>Masa main cerita ini sudah habis.</p>}
        </li>)}
      </ul>}
      <Link className="tombol" state={{ asal: key }} to={tujuanMasuk(params, true)}>Lihat contoh dan harga</Link>
    </>}
  </>
}
