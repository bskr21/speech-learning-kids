import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'

const nav = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/main', label: 'Main' },
  { to: '/orang-tua', label: 'Orang Tua' },
  { to: '/pengaturan', label: 'Pengaturan' },
]

export default function Layout() {
  const { pathname } = useLocation()
  const utama = useRef<HTMLElement>(null)
  const pathAwal = useRef(pathname)
  useEffect(() => {
    // Pemuatan awal: biarkan fokus di awal dokumen agar Tab pertama mencapai "Lewati ke konten".
    if (pathAwal.current === pathname) return
    pathAwal.current = pathname
    window.scrollTo(0, 0)
    utama.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#utama" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-surya focus:px-4 focus:py-2 focus:font-bold">
        Lewati ke konten
      </a>
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        <Link to="/" className="font-judul text-2xl font-extrabold">🦌 Petualangan Kata</Link>
        <nav aria-label="Menu utama">
          <ul className="flex flex-wrap gap-1 text-lg font-bold">
            {nav.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    `inline-flex min-h-11 items-center rounded-full px-4 ${isActive ? 'bg-surya' : 'hover:bg-surya/40'}`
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
      <footer className="mx-auto w-full max-w-5xl px-4 pb-8 pt-4 text-base">
        <nav aria-label="Tautan hukum" className="flex flex-wrap gap-x-5 gap-y-1 underline">
          <Link to="/privasi">Privasi</Link>
          <Link to="/ketentuan">Ketentuan</Link>
        </nav>
        <p className="mt-2">Dibuat dengan ❤️ untuk anak-anak Indonesia.</p>
      </footer>
    </div>
  )
}
