import { useRef, useState } from 'react'
import { useAkses } from '../lib/AksesProvider'

export function PilihAkun({ ganti }: { ganti: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { cobaLagi } = useAkses()
  const [pesan, setPesan] = useState('')
  const [sibuk, setSibuk] = useState(false)

  async function pilih(akun: string) {
    setSibuk(true)
    try {
      const res = await fetch('/api/uji?aksi=masuk&akun=' + akun, {
        method: 'POST', headers: { 'X-Simulasi': '1' }, signal: AbortSignal.timeout(12000),
      })
      if (res.status !== 204) throw new Error()
      if (akun === 'aktif') {
        try { localStorage.setItem('pk:nama:uji', 'Awan') } catch { /* Nama opsional. */ }
      }
      cobaLagi()
    } catch { setPesan('Gagal memilih akun uji. Coba lagi.') }
    finally {
      dialog.current?.close()
      setSibuk(false)
    }
  }

  return <>
    <button className={ganti ? 'tombol polos' : 'tombol'} onClick={() => {
      setPesan('')
      dialog.current?.showModal()
    }}>{ganti ? 'Ganti akun' : 'Masuk dengan Google'}</button>
    <dialog className="kartu m-auto max-h-[90dvh] w-[min(92vw,25rem)] p-5 text-tinta backdrop:bg-tinta/60"
      aria-labelledby="akun-uji" ref={dialog} onCancel={e => {
        if (sibuk) e.preventDefault()
        else setPesan('Login dibatalkan.')
      }}>
      <h2 id="akun-uji">Pilih akun simulasi</h2>
      <p>Tanpa koneksi ke Google.</p>
      <fieldset className="mt-4 grid gap-4" disabled={sibuk}>
        <button className="tombol" onClick={() => pilih('aktif')}>Paket aktif · Akun 1</button>
        <button className="tombol polos" onClick={() => pilih('kosong')}>Tanpa paket · Akun 2</button>
        <button className="tombol polos" onClick={() => pilih('kedaluwarsa')}>Paket kedaluwarsa</button>
        <button className="tombol polos" onClick={() => pilih('gagal')}>Gagal sekali, lalu aktif</button>
        <button className="min-h-11 cursor-pointer underline" onClick={() => {
          dialog.current?.close()
          setPesan('Login dibatalkan.')
        }}>Batal</button>
      </fieldset>
    </dialog>
    {pesan && <p role="status">{pesan}</p>}
  </>
}
