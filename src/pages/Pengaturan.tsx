import { useEffect } from 'react'
import { usePengaturan, type Kapital } from '../lib/settings'
import { dukungMikrofon, dukungSuara, ucapkan } from '../lib/speech'

export default function Pengaturan() {
  const { p, set, tampil } = usePengaturan()
  useEffect(() => () => window.speechSynthesis?.cancel(), [p.suara])
  const opsi: Kapital[] = ['kecil', 'KAPITAL']
  return (
    <div className="max-w-2xl py-4">
      <title>Pengaturan · Petualangan Kata</title>
      <h1 className="font-judul text-3xl font-extrabold">Pengaturan</h1>

      <section aria-labelledby="huruf" className="kartu mt-5 p-5">
        <h2 id="huruf" className="font-judul text-2xl font-extrabold">Bentuk huruf</h2>
        <p className="mt-1 text-lg">Pilih cara kata ditulis di layar. Pengenalan suara tidak terpengaruh.</p>
        <div className="mt-3 flex gap-3" role="group" aria-labelledby="huruf">
          {opsi.map((o) => (
            <button key={o} type="button" className="tombol polos" aria-pressed={p.kapital === o} onClick={() => set({ kapital: o })}>
              {o === 'kecil' ? 'huruf kecil' : 'HURUF KAPITAL'}
            </button>
          ))}
        </div>
        <p className="mt-4 text-lg">Pratinjau:</p>
        <p className="font-judul text-5xl font-extrabold" aria-live="polite">{tampil('kupu-kupu')}</p>
      </section>

      <section aria-labelledby="sw" className="kartu mt-5 p-5">
        <h2 id="sw" className="font-judul text-2xl font-extrabold">Suara permainan</h2>
        {!dukungSuara() && <p className="mt-1 text-lg">Peramban ini tidak mendukung suara contoh.</p>}
        <label className="mt-3 flex min-h-11 items-center gap-3 text-lg font-bold">
          <input type="checkbox" className="size-6 accent-koral" checked={p.suara} onChange={(e) => set({ suara: e.target.checked })} />
          Aktifkan panduan, ejaan, cerita, dan nada permainan
        </label>
        <label className="mt-3 block text-lg font-bold" htmlFor="kec">Kecepatan suara contoh di Pesta Lentera ({Math.round(p.kecepatan * 100)}%)</label>
        <input id="kec" type="range" min={0.6} max={1.2} step={0.05} value={p.kecepatan} onChange={(e) => set({ kecepatan: Number(e.target.value) })} className="mt-1 h-8 w-full accent-koral" />
        <button type="button" className="tombol polos mt-3" disabled={!p.suara || !dukungSuara()} onClick={() => ucapkan('Halo, aku Kiko!', p.kecepatan)}>🔊 Coba suara</button>
      </section>

      <section aria-labelledby="mic" className="kartu mt-5 p-5">
        <h2 id="mic" className="font-judul text-2xl font-extrabold">Mikrofon</h2>
        <p className="mt-1 text-lg">
          {dukungMikrofon()
            ? 'Pengenalan suara tersedia di peramban ini.'
            : 'Pengenalan suara tidak tersedia di peramban ini. Game memakai tombol "Aku sudah bilang" atau pilihan gambar.'}
        </p>
      </section>
    </div>
  )
}
