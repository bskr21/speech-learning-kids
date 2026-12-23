import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { useAkses } from '../lib/AksesProvider'
import { semuaCerita } from '../data/cerita'
import { kembaliKePilihan } from '../lib/layanan'
import { bisaMain } from '../lib/akses'
import { fokusBagian, label } from './Navigasi'
import { Kiko } from './Karakter'
import { useEffect, useRef, useState } from 'react'

const nav = [
  { to: '/', label: label.daftar, end: true },
  { to: '/main', label: label.peta },
  { to: '/orang-tua', label: label.orangTua },
  { to: '/pengaturan', label: 'Pengaturan' },
]

export default function Layout() {
  const { pathname, hash, search } = useLocation()
  const params = new URLSearchParams(search)
  const dariPilihan = pathname === '/orang-tua/paket'
  const kePilihan = pathname === '/orang-tua' && !hash && (params.get('bagian') === 'pilih' ||
    (!params.has('bagian') && params.has('cerita')))
  const { akses } = useAkses()
  const akun = akses.status === 'siap' ? akses.idAkun : undefined
  const sekarang = semuaCerita.find(c => c.rute === pathname && bisaMain(c, akses))
  const [terakhir, simpan] = useState<{ akun?: string, rute: string }>()
  useEffect(() => {
    if (sekarang && akses.status === 'siap') simpan({ akun, rute: sekarang.rute })
  }, [sekarang, akun, akses.status])
  const peta = sekarang ?? semuaCerita.find(c => terakhir?.akun === akun && terakhir?.rute === c.rute && bisaMain(c, akses))
  const tungguAkun = (kePilihan || hash === '#masukan' || hash === '#atur-nama' || hash === '#audio') && akses.status === 'memuat'
  const utama = useRef<HTMLElement>(null)
  const sebelumnya = useRef('')
  const misi = useRef<number | undefined>(undefined)
  useEffect(() => {
    if (tungguAkun) return
    // Kembali lewat jeda, tombol permainan, atau riwayat browser.
    const asal = misi.current
    misi.current = hash ? sekarang?.nomor : undefined
    if (!hash && sekarang && asal) {
      sebelumnya.current = pathname
      const judul = document.getElementById('peta-' + asal)
      if (judul) {
        judul.focus({ preventScroll: true })
        judul.closest('section')?.scrollIntoView({ block: 'start', behavior: 'instant' })
      } else fokusBagian('peta')
      return
    }
    if ((pathname === '/orang-tua' && ['#masukan', '#atur-nama'].includes(hash)) ||
        (pathname === '/orang-tua/paket' && hash === '#audio')) {
      sebelumnya.current = pathname
      fokusBagian(hash.slice(1))
      return
    }
    if (kePilihan && sebelumnya.current !== pathname) {
      sebelumnya.current = pathname
      fokusBagian('pilih-cerita')
      return
    }
    if (sebelumnya.current === pathname) return
    sebelumnya.current = pathname
    window.scrollTo(0, 0)
    utama.current?.focus({ preventScroll: true })
  }, [pathname, hash, tungguAkun, kePilihan, sekarang])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#utama" onClick={event => {
        event.preventDefault()
        utama.current?.focus()
      }} className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-surya focus:px-4 focus:py-2 focus:font-bold">
        Langsung ke isi halaman
      </a>
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-center gap-x-4 px-3 py-2 min-[640px]:justify-between">
        <Link to="/" className="flex min-h-11 items-center gap-1 font-judul text-2xl font-extrabold"><span aria-hidden="true"><Kiko className="w-10" senang /></span>Petualangan Kata</Link>
        <nav aria-label="Menu utama">
          <ul className="grid grid-cols-2 text-center min-[460px]:flex min-[460px]:flex-wrap justify-center text-sm lg:text-lg font-bold">
            {nav.map((n) => (
              <li key={n.to}>
                <NavLink
                  onClick={() => {
                    if (n.to === '/' && pathname === '/') fokusBagian('utama')
                  }}
                  to={n.to === '/main' && peta ? peta.rute
                    : n.to === '/orang-tua' && dariPilihan ? kembaliKePilihan(params) : n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    `inline-flex min-h-11 items-center justify-center rounded-full px-2 max-[350px]:px-1 lg:px-4 ${isActive ? 'bg-surya' : 'hover:bg-surya/40'}`
                  }
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="utama" ref={utama} tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 px-4 pb-10 outline-none">
        <Outlet />
      </main>
      <footer className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm">
        <nav aria-label="Privasi dan ketentuan" className="flex gap-x-5 underline [&>a]:flex [&>a]:min-h-11 [&>a]:items-center">
          <Link to="/privasi">Privasi</Link>
          <Link to="/ketentuan">Ketentuan</Link>
        </nav>
      </footer>
    </div>
  )
}
