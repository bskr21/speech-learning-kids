import { useEffect } from 'react'
import { Kembali, fokusBagian, label } from '../components/Navigasi'
import { rutePesanan } from '../lib/statusPesanan'
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import AudioNama from '../components/AudioNama'
import Akun from '../components/Akun'
import Masukan from '../components/Masukan'
import { tersedia, ceritaDariUrl, kembaliKePilihan, tujuanMasuk } from '../lib/layanan'
import { useAkses } from '../lib/AksesProvider'
import { PilihCerita } from '../components/CeritaOrangTua'
import { keluarga } from '../simulasi/keluarga'
import NamaPanggilan from '../components/NamaPanggilan'
import './orang-tua.css'

const menu = [
  ['milik', 'M4 4h16v16H4z M8 8l7 4-7 4z'],
  ['pembelian', 'M5 2h14v20l-4-2-3 2-3-2-4 2z M9 8h6M9 13h4'],
  ['pilih', 'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14'],
  ['status', 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 6v6l4 2'],
  ['nama', 'M3 21l5-1L21 7l-4-4L4 16z M14 6l4 4'],
  ['masukan', 'M3 4h18v13H10l-5 4v-4H3z M8 9h8M8 13h4'],
] as const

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
  const { key } = useLocation()
  const navigasi = useNavigate()
  // Tombol Kembali browser membuka entri lama, sebelum centang di halaman harga berubah.
  useEffect(() => {
    try {
      const draf = JSON.parse(sessionStorage.getItem('pk:pilihan') ?? 'null')
      if (draf?.asal !== key) return
      sessionStorage.removeItem('pk:pilihan')
      navigasi(kembaliKePilihan(new URLSearchParams(draf.query)), { replace: true })
    } catch { /* URL tetap menyimpan pilihan awal. */ }
  }, [key, navigasi])
  const bagian = params.get('bagian')
  const aktif = bagian === 'paket' ? 'pilih' : bagian ?? (params.has('pulihkan') ? 'pembelian' : adaCerita ? 'pilih' : '')
  return <section className="pilihan-keluarga" aria-label="Pilihan keluarga">
    {menu.map(([id, path]) => {
      const teks = label[id]
      const buka = aktif === id
      const ikon = <svg aria-hidden="true" viewBox="0 0 24 24"><path d={path} /></svg>
      const tujuan = id === 'milik' ? '/?filter=milik'
        : id === 'pembelian' && !keluarga ? '/orang-tua/pembelian'
        : id === 'status' && akses.status === 'siap' && akses.pesananTerakhir ? rutePesanan + akses.pesananTerakhir
        : undefined
      if (tujuan) return <Link className="baris" key={id} to={tujuan}>
        {ikon}{teks}<span aria-hidden="true">→</span>
      </Link>
      if (id === 'status') return null
      if (id === 'masukan') return <a className="baris" href="#masukan" key={id} onClick={event => {
        event.preventDefault()
        fokusBagian(id)
      }}>{ikon}{teks}<span aria-hidden="true">↓</span></a>
      if (id === 'nama' && !keluarga && akses.status === 'siap' && !akses.audio && !buka) {
        return <div key={id}>
          <Link className="baris" state={{ asal: key }} to={tujuanMasuk(params, true) + '#audio'}>
            {ikon}{teks}<span aria-hidden="true">→</span>
          </Link>
          <NamaDiLayar />
        </div>
      }
      return <div key={id}>
        <button id={id === 'nama' ? 'atur-nama' : id === 'pilih' ? 'pilih-cerita' : undefined} className="baris" aria-expanded={buka} aria-controls={id} onClick={() => {
          const baru = new URLSearchParams(params)
          baru.set('bagian', buka ? '' : id)
          setParams(baru, { replace: true, preventScrollReset: true })
        }}>{ikon}{teks}<span aria-hidden="true">{buka ? '−' : '+'}</span></button>
        <div id={id} className="space-y-2 px-2 pb-4" hidden={!buka}>
          {buka && <Rincian bagian={id} />}
        </div>
      </div>
    })}
  </section>
}

const faq = [
  ...(!tersedia ? [
    ['Cerita apa yang bisa dimainkan?', 'Pilih Main gratis di beranda untuk bermain Berburu Kue dan Layangan Merah. Lima cerita lainnya masih terkunci.'],
  ] : [
    ['Di mana cerita saya?', 'Daftar cerita menampilkan semua judul. Cerita saya hanya berisi judul aktif milik akun Anda. Buka Pembelian saya untuk melihat riwayat dan bukti pembayaran.'],
    ['Pembelian belum muncul?', 'Coba Ganti akun, lalu pilih akun Google yang dipakai saat membeli. Buka lagi Pembelian saya.'],
  ]),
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
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h1>{label.orangTua}</h1>
      <Kembali />
    </div>
    <div className="kartu buku-keluarga">
      <Akun key={akses.status === 'siap' ? akses.idAkun : akses.status} />
      <Pilihan adaCerita={cerita.length > 0} />
    </div>
    <div className="mt-7 grid items-start gap-6 md:grid-cols-[3fr_2fr]">
      <Masukan awal={cerita.length === 1 ? cerita[0].nomor : undefined} />
      <section aria-labelledby="bantuan" className="py-3">
        <h2 id="bantuan">Bantuan orang tua</h2>
        <p className="mb-4">Pilih cerita bersama, putar HP ke samping, lalu ajak anak mencari huruf satu per satu. Pilih misi dari Peta misi untuk mengulang latihan.</p>
        {faq.map(([q, a]) => <details key={q} className="border-t border-tinta/30 py-1">
          <summary className="min-h-11 cursor-pointer py-3 font-extrabold">{q}</summary>
          <p className="pb-3">{a}</p>
        </details>)}
        {tersedia && <p className="mt-4"><button className="min-h-11 cursor-pointer font-extrabold underline" onClick={() => fokusBagian('masukan')}>Minta bantuan</button> · Pilih <strong>Masalah teknis</strong>.</p>}
      </section>
    </div>
  </div>
}
