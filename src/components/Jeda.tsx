import { useLayoutEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Kembali, label } from './Navigasi'

interface JedaProps {
  namaAnak?: string
  judul: string
  lanjut: () => void
  ulang: () => void
}

export function Jeda({ namaAnak, judul, lanjut, ulang }: JedaProps) {
  const { pathname } = useLocation()
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const panel = dialog.current!
    panel.showModal()
    return () => panel.close()
  }, [])

  return (
    <dialog className="istirahat kartu" ref={dialog} aria-labelledby="jeda" onCancel={lanjut}>
      <h2 id="jeda">Istirahat dulu{namaAnak && <>, <bdi>{namaAnak}</bdi></>}!</h2>
      <p>{judul}</p>
      <button className="tombol" onClick={lanjut}><span aria-hidden="true">▶</span> Lanjut</button>
      <button className="tombol polos" onClick={ulang}><span aria-hidden="true">↻</span> Ulangi misi</button>
      <Link className="tombol polos" to={pathname} replace>{label.peta}</Link>
      <Kembali replace />
    </dialog>
  )
}
