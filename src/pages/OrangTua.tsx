import { rutePesanan } from '../lib/statusPesanan'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import AudioNama from '../components/AudioNama'
import Akun from '../components/Akun'
import Masukan from '../components/Masukan'
import { ceritaDariUrl, tujuanMasuk } from '../lib/layanan'
import { useAkses } from '../lib/AksesProvider'
import { PilihCerita } from '../components/CeritaOrangTua'
import { keluarga } from '../simulasi/keluarga'
import NamaPanggilan from '../components/NamaPanggilan'
import './orang-tua.css'

const menu = [
  ['pilih', 'Pilih cerita baru', 'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14'],
  ['nama', 'Atur Nama Sapaan', 'M3 21l5-1L21 7l-4-4L4 16z M14 6l4 4'],
  ['pembelian', 'Pembelian saya', 'M5 2h14v20l-4-2-3 2-3-2-4 2z M9 8h6M9 13h4'],
  ['masukan', 'Beri masukan', 'M3 4h18v13H10l-5 4v-4H3z M8 9h8M8 13h4'],
]

function NamaDiLayar() {
  const { akses } = useAkses()
  if (akses.status !== 'siap' || akses.hakNama !== 'aktif' || !akses.idAkun) return null
  return <details className="pb-2">
    <summary className="min-h-11 cursor-pointer py-3 font-extrabold">Ubah nama di layar saja</summary>
    <p>Perubahan ini tidak mengubah rekaman suara.</p>
    <NamaPanggilan key={akses.idAkun} akses={akses} />
  </details>
}

function Rincian({ bagian }: { bagian: string }) {
  const { akses } = useAkses()
  const [params] = useSearchParams()
  if (akses.status === 'memuat') return <p>Sebentar, kami sedang mengecek cerita Anda…</p>
  if (akses.status !== 'siap') return <p>Cerita belum bisa ditampilkan. Coba lagi dari bagian akun.</p>
  if (bagian === 'pembelian') return <p>Semua cerita bisa dimainkan tanpa membeli di versi keluarga.</p>
  if (bagian === 'pilih') return <PilihCerita akses={akses} />
  if (keluarga) return <p>Nama sudah diatur di versi keluarga.</p>
  if (!akses.audio) return <Navigate replace to={tujuanMasuk(params, true) + '#audio'} />
  return <>
    <AudioNama />
    <NamaDiLayar />
  </>
}

function Pilihan({ adaCerita }: { adaCerita: boolean }) {
  const { akses } = useAkses()
  const [params, setParams] = useSearchParams()
  const bagian = params.get('bagian')
  const aktif = bagian === 'paket' ? 'pilih' : bagian ?? (params.has('pulihkan') ? 'pembelian' : adaCerita ? 'pilih' : '')
  return <section className="pilihan-keluarga" aria-label="Pilihan keluarga">
    {akses.status === 'siap' && akses.pesananTerakhir &&
      <Link className="baris" to={rutePesanan + akses.pesananTerakhir}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></svg>
        Status pesanan terakhir<span aria-hidden="true">→</span>
      </Link>}
    {menu.map(([id, label, path]) => {
      const buka = aktif === id
      const ikon = <svg aria-hidden="true" viewBox="0 0 24 24"><path d={path} /></svg>
      if (id === 'pembelian' && !keluarga) return <Link className="baris" key={id} to="/orang-tua/pembelian">
        {ikon}{label}<span aria-hidden="true">→</span>
      </Link>
      if (id === 'masukan') return <a className="baris" href="#masukan" key={id} onClick={event => {
        event.preventDefault()
        const judul = document.getElementById(id)
        judul?.focus({ preventScroll: true })
        judul?.scrollIntoView({ block: 'start', behavior: 'instant' })
      }}>{ikon}{label}<span aria-hidden="true">↓</span></a>
      if (id === 'nama' && !keluarga && akses.status === 'siap' && !akses.audio && !buka) {
        return <div key={id}>
          <Link className="baris" to={tujuanMasuk(params, true) + '#audio'}>
            {ikon}{label}<span aria-hidden="true">→</span>
          </Link>
          <NamaDiLayar />
        </div>
      }
      return <div key={id}>
        <button id={id === 'nama' ? 'atur-nama' : undefined} className="baris" aria-expanded={buka} aria-controls={id} onClick={() => {
          const baru = new URLSearchParams(params)
          baru.set('bagian', buka ? '' : id)
          setParams(baru, { replace: true, preventScrollReset: true })
        }}>{ikon}{label}<span aria-hidden="true">{buka ? '−' : '+'}</span></button>
        <div id={id} className="space-y-2 px-2 pb-4" hidden={!buka}>
          {buka && <Rincian bagian={id} />}
        </div>
      </div>
    })}
  </section>
}

const faq = [
  ['Pembelian belum muncul?', 'Coba Ganti akun, lalu pilih akun Google yang dipakai saat membeli. Buka lagi Pembelian saya.'],
  ['Untuk usia berapa?', 'Untuk anak usia 3–8 tahun. Anak berlatih dengan kata-kata pendek yang sering dipakai sehari-hari.'],
  ['Apakah ini terapi wicara?', 'Bukan. Ini game belajar yang menyenangkan. Jika Anda khawatir dengan perkembangan bicara anak, hubungi terapis wicara atau dokter anak.'],
  ['Bagaimana kalau anak kesulitan?', 'Pilih Petunjuk untuk menyorot satu huruf. Bintang anak tetap aman meski salah ketik.'],
  ['Mengapa ada pilihan HURUF BESAR?', 'Sebagian anak yang baru belajar membaca lebih mudah mengenali huruf besar. Anda bisa mengubahnya di Pengaturan.'],
  ['Apakah suara anak direkam?', 'Tidak. Anak cukup mengetik di layar atau pada keyboard.'],
]

export default function OrangTua() {
  const { akses } = useAkses()
  const [params] = useSearchParams()
  if (!keluarga && (params.get('bagian') === 'pembelian' || (params.has('pulihkan') && !params.has('bagian')))) {
    const login = params.get('login')
    return <Navigate replace to={'/orang-tua/pembelian' + (login === 'batal' || login === 'gagal' ? '?login=' + login : '')} />
  }
  const cerita = ceritaDariUrl(params)
  return <div className="orang-tua">
    <title>Untuk orang tua · Petualangan Kata</title>
    <div className="mb-4 flex flex-wrap items-center justify-between">
      <h1>Untuk orang tua</h1>
      <Link to="/" className="inline-flex min-h-11 items-center font-bold underline">← Kembali ke beranda</Link>
    </div>
    <div className="kartu buku-keluarga">
      <Akun key={akses.status === 'siap' ? akses.idAkun : akses.status} />
      <Pilihan adaCerita={cerita.length > 0} />
    </div>
    <div className="mt-7 grid items-start gap-6 md:grid-cols-[3fr_2fr]">
      <Masukan awal={cerita.length === 1 ? cerita[0].nomor : undefined} />
      <section aria-labelledby="bantuan" className="py-3">
        <h2 id="bantuan">Bantuan orang tua</h2>
        <p className="mb-4">Pilih cerita bersama, putar HP ke samping, lalu ajak anak mencari huruf satu per satu. Pilih misi dari peta untuk mengulang latihan.</p>
        {faq.map(([q, a]) => <details key={q} className="border-t border-tinta/30 py-1">
          <summary className="min-h-11 cursor-pointer py-3 font-extrabold">{q}</summary>
          <p className="pb-3">{a}</p>
        </details>)}
        <p className="mt-4">Masih perlu bantuan? Pilih <strong>Masalah teknis</strong> di formulir masukan.</p>
      </section>
    </div>
  </div>
}
