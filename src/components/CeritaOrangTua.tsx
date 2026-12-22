import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { semuaCerita, type Cerita } from '../data/cerita'
import { aksesCerita, bisaMain, type HakKeluarga } from '../lib/akses'
import { ceritaDariUrl } from '../lib/layanan'
import { bacaProgres, progresCerita, ruteLanjut } from '../lib/progres'

type Akun = HakKeluarga & { status: 'siap' }

function Mainkan({ cerita }: { cerita: Cerita }) {
  const progres = progresCerita(bacaProgres(cerita), cerita)
  const label = !progres.berikut ? 'Main lagi' : progres.jumlah ? 'Lanjut' : 'Main'
  return <Link className="main-langsung" to={ruteLanjut(cerita, progres)}>
    <strong>{cerita.judul}</strong>
    <span>{label} <span aria-hidden="true">▶</span></span>
  </Link>
}

export function Pembelian({ akses }: { akses: Akun }) {
  if (!akses.email) return <p>Masuk dengan akun Google yang dipakai saat membeli untuk melihat cerita Anda.</p>
  const dibeli = semuaCerita.filter(c => {
    const hak = aksesCerita(c, akses)
    return hak === 'dimiliki' || hak === 'kedaluwarsa'
  })
  if (!dibeli.length) return <p>Belum ada pembelian di akun ini. Jika pernah membeli dengan akun lain, pilih <strong>Ganti akun</strong>.</p>

  return <>
    <ul className="daftar-beli">{dibeli.map(c => <li key={c.nomor}>
      {bisaMain(c, akses) ? <Mainkan cerita={c} /> :
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-2">
          <strong>{c.judul}</strong><span>Masa main habis</span>
        </div>}
    </li>)}</ul>
    <p>Bintang dan nama panggilan hanya tersimpan di browser yang dipakai saat bermain.</p>
  </>
}

function Konfirmasi() {
  const [dewasa, setDewasa] = useState(false)
  return <div>
    <label className="flex min-h-11 cursor-pointer items-center gap-3 font-bold">
      <input type="checkbox" className="size-5 shrink-0 accent-tinta" checked={dewasa} onChange={e => setDewasa(e.target.checked)} />
      Saya orang tua atau wali.
    </label>
    {dewasa && <p role="status">Konfirmasi diterima. Belum ada biaya.</p>}
  </div>
}

export function PilihCerita({ akses }: { akses: Akun }) {
  const [params, setParams] = useSearchParams()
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
    {terbuka.map(c => <Mainkan key={c.nomor} cerita={c} />)}
    {!pilihan.length ? <p>Semua cerita sudah bisa dimainkan.</p> : <>
      <fieldset>
        <legend className="mb-2">Centang satu atau beberapa cerita yang ingin Anda beli.</legend>
        {pilihan.map(c => <label key={c.nomor} className="pilih-judul">
          <input type="checkbox" name="judul" value={c.nomor} checked={terpilih.includes(c)}
            onChange={e => pilih(c, e.currentTarget.checked)} />
          {c.judul}
        </label>)}
      </fieldset>
      <p className="font-extrabold" role="status">{terpilih.length ? terpilih.length + ' cerita dipilih' : 'Belum ada cerita yang dipilih'}</p>
      {terpilih.length > 0 && <ul className="divide-y divide-tinta/20 rounded-xl bg-krem px-3">
        {terpilih.map(c => <li key={c.nomor} className="py-3">
          <strong>{c.judul} · {c.aksi.length} misi</strong>
          <p>{c.tujuan}</p>
          {aksesCerita(c, akses) === 'kedaluwarsa' && <p>Masa main cerita ini sudah habis.</p>}
        </li>)}
      </ul>}
      <p>Pembayaran belum tersedia di versi ini.</p>
      {terpilih.length > 0 && akses.email &&
        <Konfirmasi key={akses.idAkun + ':' + terpilih.map(c => c.nomor).join(',')} />}
    </>}
  </>
}
