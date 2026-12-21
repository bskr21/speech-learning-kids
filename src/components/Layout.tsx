import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { Kiko } from './Karakter'
import { useEffect, useRef } from 'react'

const nav = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/main', label: 'Peta aksi' },
  { to: '/orang-tua', label: 'Orang Tua' },
  { to: '/pengaturan', label: 'Pengaturan' },
]

export default function Layout() {
  const { pathname } = useLocation()
  const utama = useRef<HTMLElement>(null)
  const sebelumnya = useRef(pathname)
  useEffect(() => {
    if (sebelumnya.current === pathname) return
    sebelumnya.current = pathname
    window.scrollTo(0, 0)
    utama.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#utama" onClick={event => {
        event.preventDefault()
        utama.current?.focus()
      }} className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-surya focus:px-4 focus:py-2 focus:font-bold">
        Lewati ke konten
      </a>
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-center gap-x-4 px-3 py-2 min-[640px]:justify-between">
        <Link to="/" className="flex min-h-11 items-center gap-1 font-judul text-2xl font-extrabold"><span aria-hidden="true"><Kiko className="w-10" senang /></span>Petualangan Kata</Link>
        <nav aria-label="Menu utama">
          <ul className="flex flex-wrap justify-center text-sm lg:text-lg font-bold">
            {nav.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    `inline-flex min-h-11 items-center rounded-full px-2 max-[350px]:px-1 lg:px-4 ${isActive ? 'bg-surya' : 'hover:bg-surya/40'}`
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
        <nav aria-label="Tautan hukum" className="flex gap-x-5 underline [&>a]:flex [&>a]:min-h-11 [&>a]:items-center">
          <Link to="/privasi">Privasi</Link>
          <Link to="/ketentuan">Ketentuan</Link>
        </nav>
        <p>Suara Kiko dan Bubu dibuat dengan ElevenLabs (elevenlabs.io).</p>
      </footer>
    </div>
  )
}
