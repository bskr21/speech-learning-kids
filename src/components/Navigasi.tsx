import { Link, useLocation, useNavigate } from 'react-router-dom'

export const label = {
  daftar: 'Daftar cerita',
  milik: 'Cerita saya',
  pembelian: 'Pembelian saya',
  pilih: 'Pilih cerita baru',
  status: 'Status pesanan terakhir',
  nama: 'Atur Nama Sapaan',
  masukan: 'Beri masukan',
  orangTua: 'Untuk orang tua',
  peta: 'Peta misi',
}

export function Kembali({ replace = false }: { replace?: boolean }) {
  return <Link to="/" className="tombol polos" replace={replace}>
    <span aria-hidden="true">←</span> Kembali ke beranda
  </Link>
}

export function KembaliKePeta() {
  const { pathname, state } = useLocation()
  const navigasi = useNavigate()
  function kembali() {
    if (state?.dariPeta) navigasi(-1)
    else navigasi(pathname, { replace: true })
  }
  return <button className="tombol polos" onClick={kembali}>
    <span aria-hidden="true">←</span> {label.peta}
  </button>
}

export function Bantuan() {
  return <Link className="inline-block py-3 font-extrabold underline" to="/orang-tua#masukan">Minta bantuan</Link>
}

export function fokusBagian(id: string) {
  const judul = document.getElementById(id)
  if (!judul) return
  const tujuan = id === 'masukan' ? document.querySelector<HTMLElement>('.form-masukan select:not(:disabled)') : null
  const fokus = tujuan ?? judul
  fokus.focus({ preventScroll: true })
  judul.scrollIntoView({ block: 'start', behavior: 'instant' })
}
