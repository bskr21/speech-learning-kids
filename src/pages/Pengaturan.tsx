import { useEffect, useState } from 'react'
import { Nada } from '../lib/nada'
import { usePengaturan, type Kapital } from '../lib/settings'

export default function Pengaturan() {
  const { p, set, tampil } = usePengaturan()
  const [nada] = useState(() => new Nada())
  useEffect(() => () => nada.tutup(), [nada, p.suara, p.panduan])
  const opsi: Kapital[] = ['kecil', 'KAPITAL']
  return (
    <div className="max-w-2xl py-4">
      <title>Pengaturan · Petualangan Kata</title>
      <h1 className="font-judul text-3xl font-extrabold">Pengaturan</h1>

      <section aria-labelledby="huruf" className="kartu mt-5 p-5">
        <h2 id="huruf" className="font-judul text-2xl font-extrabold">Pilihan huruf</h2>
        <p className="mt-1 text-lg">Mau pakai huruf kecil atau huruf besar?</p>
        <div className="mt-3 flex flex-wrap gap-3" role="group" aria-labelledby="huruf">
          {opsi.map((o) => (
            <button key={o} type="button" className="tombol polos" aria-pressed={p.kapital === o} onClick={() => set({ kapital: o })}>
              {o === 'kecil' ? 'huruf kecil' : 'HURUF BESAR'}
            </button>
          ))}
        </div>
        <p className="mt-4 text-lg">Contoh di layar</p>
        <p className="font-judul text-[clamp(2rem,9vw,3rem)] font-extrabold" aria-live="polite">{tampil('jembatan')}</p>
      </section>

      <section aria-labelledby="sw" className="kartu mt-5 p-5">
        <h2 id="sw" className="font-judul text-2xl font-extrabold">Suara permainan</h2>
        <label className="mt-3 flex min-h-11 items-center gap-3 text-lg font-bold">
          <input type="checkbox" className="size-6 accent-koral" checked={p.suara} onChange={(e) => set({ suara: e.target.checked })} />
          Suara permainan, termasuk efek dan musik
        </label>
        <label className="flex min-h-11 items-center gap-3 text-lg font-bold">
          <input type="checkbox" className="size-6 accent-koral" disabled={!p.suara} checked={p.panduan} onChange={e => set({ panduan: e.target.checked })} />
          Bacakan panduan dan ejaan jika tersedia
        </label>
        <button type="button" className="tombol polos mt-3" disabled={!p.suara || !p.panduan} onClick={() => nada.ucap('sapa')}>
          Coba suara
        </button>
      </section>
    </div>
  )
}
