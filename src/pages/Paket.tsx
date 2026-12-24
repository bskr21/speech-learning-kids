import { Bantuan, label } from '../components/Navigasi'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { aksiPaus } from '../data/paus'
import { cerita } from '../components/DaftarSampul'
import { Paus } from '../components/Sampul'
import { Mainkan } from '../components/CeritaOrangTua'
import ContohSapaan from '../components/ContohSapaan'
import Akun from '../components/Akun'
import Konfirmasi from '../components/Konfirmasi'
import { useAkses } from '../lib/AksesProvider'
import { tersedia, ceritaDariUrl, kembaliKePilihan, simulasi } from '../lib/layanan'
import { penawaran, rincian, rupiah } from '../lib/penawaran'
import { keluarga } from '../simulasi/keluarga'
import './orang-tua.css'
import './paket.css'

const daftar = cerita.filter(c => penawaran.judul.includes(c.main.nomor))

function Cuplikan() {
  const dialog = aksiPaus[0].pembuka
  return <section aria-labelledby="cuplikan" className="cuplikan">
    <svg viewBox="0 0 260 210" aria-hidden="true"><Paus /></svg>
    <div>
      <h2 id="cuplikan">Cuplikan Paus Kecil</h2>
      <p>“{dialog[1].teks}”</p>
      <p>“{dialog[3].teks}”</p>
    </div>
    {!keluarga && <ContohSapaan />}
  </section>
}

export default function Paket() {
  const { state } = useLocation()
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
    if (state?.asal) {
      try {
        sessionStorage.setItem('pk:pilihan', JSON.stringify({ asal: state.asal, query: baru.toString() }))
      } catch { /* Masih bisa kembali melalui tautan Untuk orang tua. */ }
    }
    setParams(baru, { replace: true, preventScrollReset: true, state })
  }

  return <div className="orang-tua beli">
    <title>Pilih cerita baru · Petualangan Kata</title>
    <div className="flex flex-wrap items-center justify-between gap-4">
      <h1>{label.pilih}</h1>
      <Link className="tombol polos" replace to={kembaliKePilihan(params)}><span aria-hidden="true">←</span> {label.orangTua}</Link>
    </div>
    <p className="mt-4"><strong>{rupiah(penawaran.hargaSatuan)} per cerita</strong>{simulasi && ` untuk ${isi.bulan} bulan`}. Kustom nama <strong>{rupiah(penawaran.hargaAudio)}</strong>.</p>
    {simulasi ? <p>Simulasi tanpa tagihan.</p> : <p className="font-extrabold">Pembayaran segera tersedia. Pilih judul untuk melihat total harga.</p>}
    <Cuplikan />
    <div className="buku-beli">
      <section className="kartu isi-beli" aria-labelledby="daftar">
        <h2 id="daftar">Cerita pilihan keluarga</h2>
        <p>Kustom nama sapaan akan membuat cerita jadi lebih personal untuk si Kecil.</p>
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
          if (hak === 'aktif') return <Mainkan key={id} cerita={main} akun={akun.idAkun} />
          const dipilih = isi.cerita.includes(id)
          return <label key={id} className="pilih-judul pilihan-beli">
            <input type="checkbox" checked={dipilih} onChange={() => pilih(dipilih
              ? isi.cerita.filter(n => n !== id) : [...isi.cerita, id])} />
            <svg viewBox="0 0 260 210" style={{ background: langit }} aria-hidden="true"><Gambar /></svg>
            <span>{main.judul}<small>{main.aksi.length} misi · Teks{hak === 'kedaluwarsa' && ' · Masa main habis'}</small></span>
            <strong>{rupiah(penawaran.hargaSatuan)}</strong>
          </label>
        })}
        {!keluarga && <section className="audio-nama" aria-labelledby="audio">
          <h2 id="audio" tabIndex={-1}>{simulasi ? 'Order Nama Kustom' : 'Nama sapaan kustom'}</h2>
          {akun?.idAkun && state?.dihapus === akun.idAkun && !akun.audio && <p role="status" className="font-extrabold">Nama kustom dan rekaman sudah dihapus. Cerita Anda tetap tersedia.</p>}
          {akun?.audio ? <>
            <p>{akun.sapaan?.digunakan === false ? 'Nama tersimpan. Gunakan lagi kapan saja secara gratis.' : 'Akun ini sudah memiliki kustom nama.'}</p>
            <Link className="tombol mt-3" to="/orang-tua?bagian=nama#atur-nama">{label.nama}</Link>
          </> : <>
            {simulasi ? <p>Cukup order 1x dan bisa langsung digunakan di seluruh cerita yang dibeli.</p> :
              <p>Pembuatan sapaan belum tersedia. Anda bisa mendengarkan contoh di atas.</p>}
            <label className="pilih-judul my-2">
              <input type="checkbox" checked={isi.audio} disabled={!akun}
                onChange={e => pilih(isi.cerita, e.target.checked)} />
              <span>Tambah kustom nama</span><strong className="ml-auto">{rupiah(penawaran.hargaAudio)}</strong>
            </label>
            {simulasi && <p>Siapkan nama lengkap dan nama panggilan si Kecil untuk didaftarkan setelah pembayaran.</p>}
          </>}
        </section>}
      </section>
      <section className="kartu min-w-0 overflow-clip" aria-labelledby="ringkasan">
        <div className="isi-beli space-y-3">
          <h2 id="ringkasan">Pilihan Anda</h2>
          <div role="status">
            {jumlah > 0 && <p>{daftar.filter(c => isi.cerita.includes(c.main.nomor)).map(c => c.main.judul).join(', ')}</p>}
            {jumlah > 0 && <p>{jumlah} cerita · {rupiah(jumlah * penawaran.hargaSatuan)}</p>}
            {isi.audio && <p>Kustom nama · {rupiah(penawaran.hargaAudio)}</p>}
            <p className="total">{isi.total ? 'Total' : 'Belum ada pilihan'} <strong>{rupiah(isi.total)}</strong></p>
            {isi.audio && <p>Termasuk 1 nama lengkap dan 1 nama panggilan. Cerita dibeli terpisah.</p>}
          </div>
          {simulasi ? <p>Akses cerita berlaku {isi.bulan} bulan sejak pembayaran berhasil, tanpa perpanjangan otomatis. Gunakan akun Google yang sama saat pindah HP.</p> :
            <button type="button" className="tombol w-full" disabled>Pembayaran segera tersedia</button>}
          <div className="flex flex-wrap gap-x-5 font-bold underline [&>a]:py-3">
            <Link to="/ketentuan">Ketentuan</Link><Link to="/privasi">Privasi</Link>
            {tersedia && <Bantuan />}
          </div>
        </div>
        {tersedia && <Akun untukBeli key={akun?.idAkun ?? akses.status} />}
        {simulasi && akun?.email && akun.idAkun && isi.total > 0 &&
          <div className="isi-beli space-y-4">
            <Konfirmasi key={JSON.stringify([akun.idAkun, akun.email, isi])} idAkun={akun.idAkun} email={akun.email} isi={isi} />
          </div>}
      </section>
    </div>
  </div>
}
