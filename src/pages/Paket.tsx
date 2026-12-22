import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { aksiPaus } from '../data/paus'
import { cerita } from '../components/DaftarSampul'
import { Paus } from '../components/Sampul'
import { Mainkan } from '../components/CeritaOrangTua'
import AudioNama from '../components/AudioNama'
import Akun from '../components/Akun'
import Konfirmasi from '../components/Konfirmasi'
import NamaPanggilan from '../components/NamaPanggilan'
import { useAkses } from '../lib/AksesProvider'
import { ceritaDariUrl, simulasi } from '../lib/layanan'
import { penawaran, rincian, rupiah } from '../lib/penawaran'
import { keluarga } from '../simulasi/keluarga'
import contohNama from '../assets/awan.mp3'
import suara from '../assets/sapaan.mp3'
import './orang-tua.css'
import './paket.css'

const daftar = cerita.filter(c => penawaran.judul.includes(c.main.nomor))

function Cuplikan() {
  const [gagal, setGagal] = useState(false)
  const [nama, setNama] = useState(false)
  const dialog = aksiPaus[0].pembuka
  return <section aria-labelledby="cuplikan" className="cuplikan">
    <svg viewBox="0 0 260 210" aria-hidden="true"><Paus /></svg>
    <div>
      <h2 id="cuplikan">Cuplikan Paus Kecil</h2>
      <p>“{dialog[1].teks}”</p>
      <p>“{dialog[3].teks}”</p>
    </div>
    <div>
      <h2>Contoh sapaan</h2>
      <p>Di layar, anak bisa disapa “Hai, Awan!”</p>
      {!keluarga && <>
        <div role="group" aria-label="Jenis sapaan" className="pilih-sapaan">
          {['Biasa', 'Dengan nama'].map((label, i) => <button key={label} aria-pressed={nama === !!i}
            onClick={() => { setNama(!!i); setGagal(false) }}>{label}</button>)}
        </div>
        <audio controls preload="metadata" aria-label="Contoh suara Kiko" src={nama ? contohNama : suara} onError={() => setGagal(true)} />
        {gagal && <p role="alert">Suara belum bisa diputar. Baca teksnya di bawah.</p>}
        <details><summary className="cursor-pointer py-2 font-bold underline">Teks contoh suara</summary>
          <p>{nama ? 'Hai, Awan Biru! Aku Kiko, dan ini temanku Bubu. Ayo, Awan, kita mulai petualangan kita!'
            : dialog[0].teks + ' ' + dialog[3].teks}</p>
        </details>
      </>}
    </div>
  </section>
}

export default function Paket() {
  const { akses } = useAkses()
  const [params, setParams] = useSearchParams()
  const akun = akses.status === 'siap' ? akses : undefined
  const isi = rincian(akun ?? { koleksi: {} }, ceritaDariUrl(params).map(c => c.nomor), params.get('audio') === '1')
  const sisa = daftar.filter(c => akun?.koleksi[c.main.nomor] !== 'aktif')
  const jumlah = isi.cerita.length
  const semua = sisa.map(c => c.main.nomor)

  function pilih(nomor: number[], audio = isi.audio) {
    const baru = new URLSearchParams()
    for (const id of nomor) baru.append('cerita', String(id))
    if (audio) baru.set('audio', '1')
    setParams(baru, { replace: true, preventScrollReset: true })
  }

  return <div className="orang-tua beli" onPlayCapture={e => {
    for (const klip of e.currentTarget.querySelectorAll('audio')) if (klip !== e.target) klip.pause()
  }}>
    <title>Pilih cerita baru · Petualangan Kata</title>
    <div className="flex flex-wrap items-center justify-between gap-x-4">
      <h1>Pilih cerita baru</h1>
      <Link className="py-3 font-bold underline" to={'/orang-tua?bagian=pilih' + isi.cerita.map(id => '&cerita=' + id).join('')}>← Untuk orang tua</Link>
    </div>
    <p><strong>{rupiah(penawaran.hargaSatuan)} per cerita</strong> untuk {isi.bulan} bulan. Audio nama bisa ditambahkan seharga <strong>{rupiah(penawaran.hargaAudio)}</strong>.</p>
    <p>Simulasi tanpa tagihan.</p>
    <Cuplikan />
    <div className="buku-beli">
      <section className="kartu isi-beli" aria-labelledby="daftar">
        <h2 id="daftar">Cerita pilihan keluarga</h2>
        <p>Panduan cerita tetap berupa teks. Audio nama menambahkan sapaan suara.</p>
        {akun && sisa.length > 0 && <>
          <p className="mt-2">Centang satu atau beberapa judul.</p>
          <button className="min-h-11 cursor-pointer font-extrabold underline"
            onClick={() => pilih(jumlah === sisa.length ? [] : semua)}>
            {jumlah === sisa.length ? 'Hapus pilihan cerita' : 'Pilih semua · ' + rupiah(sisa.length * penawaran.hargaSatuan)}
          </button>
        </>}
        {akun && daftar.map(({ main, Gambar, langit }) => {
          const id = main.nomor
          const hak = akun.koleksi[id]
          if (hak === 'aktif') return <Mainkan key={id} cerita={main} />
          const dipilih = isi.cerita.includes(id)
          return <label key={id} className="pilih-judul pilihan-beli">
            <input type="checkbox" checked={dipilih} onChange={() => pilih(dipilih
              ? isi.cerita.filter(n => n !== id) : [...isi.cerita, id])} />
            <svg viewBox="0 0 260 210" style={{ background: langit }} aria-hidden="true"><Gambar /></svg>
            <span>{main.judul}<small>{main.aksi.length} misi · Teks{hak === 'kedaluwarsa' && ' · Masa main habis'}</small></span>
            <strong>{rupiah(penawaran.hargaSatuan)}</strong>
          </label>
        })}
        {!keluarga && <AudioNama dipilih={isi.audio} pilih={audio => pilih(isi.cerita, audio)} />}
        {akun?.hakNama === 'aktif' && akun.idAkun && !keluarga &&
          <div className="mt-4 border-t border-tinta/30 pt-4">
            <h2>Nama di layar</h2>
            <p>Perubahan di sini hanya berlaku untuk teks.</p>
            <NamaPanggilan key={akun.idAkun} akses={akun} />
          </div>}
      </section>
      <section className="kartu min-w-0 overflow-clip" aria-labelledby="ringkasan">
        <div className="isi-beli space-y-3">
          <h2 id="ringkasan">Pilihan Anda</h2>
          <div role="status">
            {jumlah > 0 && <p>{daftar.filter(c => isi.cerita.includes(c.main.nomor)).map(c => c.main.judul).join(', ')}</p>}
            {jumlah > 0 && <p>{jumlah} cerita · {rupiah(jumlah * penawaran.hargaSatuan)}</p>}
            {isi.audio && <p>Audio nama · {rupiah(penawaran.hargaAudio)}</p>}
            <p className="total">{isi.total ? 'Total' : 'Belum ada pilihan'} <strong>{rupiah(isi.total)}</strong></p>
            {isi.audio && <p>Termasuk 1 nama lengkap dan 1 nama panggilan. Audio tidak membuka cerita.</p>}
          </div>
          <p>Akses cerita berlaku {isi.bulan} bulan sejak pembayaran berhasil, tanpa perpanjangan otomatis. Gunakan akun Google yang sama saat pindah HP.</p>
          <p><strong>Pengembalian dana</strong> · Pesanan uji bisa dibatalkan di kasir. Tidak ada uang untuk dikembalikan. Aturan pembelian asli belum ditetapkan.</p>
          <div className="flex flex-wrap gap-x-5 font-bold underline [&>a]:py-3">
            <Link to="/ketentuan">Ketentuan</Link><Link to="/privasi">Privasi</Link>
            <Link to="/orang-tua#masukan">Bantuan</Link>
          </div>
          {!simulasi && <p>Kasir belum tersedia di versi ini.</p>}
        </div>
        <Akun untukBeli key={akun?.idAkun ?? akses.status} />
        {simulasi && akun?.email && akun.idAkun && isi.total > 0 &&
          <div className="isi-beli space-y-4">
            <Konfirmasi key={JSON.stringify([akun.idAkun, akun.email, isi])} idAkun={akun.idAkun} email={akun.email} isi={isi} />
          </div>}
      </section>
    </div>
  </div>
}
