import { useLayoutEffect, useRef } from 'react'
import { Kembali, KembaliKePeta } from './Navigasi'

interface JedaProps {
  namaAnak?: string
  judul: string
  lanjut: () => void
  ulang: () => void
}

export function Jeda({ namaAnak, judul, lanjut, ulang }: JedaProps) {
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
      <KembaliKePeta />
      <Kembali replace />
    </dialog>
  )
}
