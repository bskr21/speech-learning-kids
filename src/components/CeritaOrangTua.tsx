import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { semuaCerita, type Cerita } from '../data/cerita'
import { aksesCerita, bisaMain, type HakKeluarga } from '../lib/akses'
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

function Konfirmasi({ cerita }: { cerita: Cerita }) {
  const [dewasa, setDewasa] = useState(false)
  return <div>
    <label className="flex min-h-11 cursor-pointer items-center gap-3 font-bold">
      <input type="checkbox" className="size-5 shrink-0 accent-tinta" checked={dewasa} onChange={e => setDewasa(e.target.checked)} />
      Saya orang tua atau wali.
    </label>
    {dewasa && <p role="status">Anda memilih <strong>{cerita.judul}</strong>. Belum ada biaya.</p>}
  </div>
}

export function PilihCerita({ akses, cerita }: { akses: Akun, cerita?: Cerita }) {
  const [params, setParams] = useSearchParams()
  const pilihan = semuaCerita.filter(c => !bisaMain(c, akses))
  const terpilih = pilihan.find(c => c === cerita)
  function pilih(nomor: number) {
    const baru = new URLSearchParams(params)
    baru.delete('pulihkan')
    baru.set('bagian', 'pilih')
    baru.set('cerita', String(nomor))
    setParams(baru, { replace: true, preventScrollReset: true })
  }

  return <>
    {cerita && bisaMain(cerita, akses) && <Mainkan cerita={cerita} />}
    {!pilihan.length ? <p>Semua cerita sudah bisa dimainkan.</p> : <>
      <p>Cerita dijual satuan. Pilih satu judul untuk membaca ringkasannya.</p>
      <fieldset>
        <legend className="sr-only">Daftar cerita</legend>
        {pilihan.map(c => <label key={c.nomor} className="pilih-judul">
          <input type="radio" name="judul" checked={terpilih === c} onChange={() => pilih(c.nomor)} />
          {c.judul}
        </label>)}
      </fieldset>
      {terpilih && <div className="rounded-xl bg-krem p-3" aria-live="polite">
        <strong>{terpilih.judul} · {terpilih.aksi.length} misi</strong>
        <p>{terpilih.tujuan}</p>
        {aksesCerita(terpilih, akses) === 'kedaluwarsa' && <p>Masa main cerita ini sudah habis.</p>}
      </div>}
      <p>Pembayaran belum tersedia di versi ini.</p>
      {terpilih && akses.email && <Konfirmasi key={akses.idAkun + ':' + terpilih.nomor} cerita={terpilih} />}
    </>}
  </>
}
