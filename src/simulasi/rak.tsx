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
        try {
          if (!localStorage.getItem('pk:uji:sapaan')) {
            if (localStorage.getItem('pk:nama:uji') === null) localStorage.setItem('pk:nama:uji', 'Ken')
            localStorage.setItem('pk:uji:sapaan', '1')
          }
        } catch { /* Nama opsional. */ }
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
      <h2 id="akun-uji">Pilih akun contoh</h2>
      <p>Anda tidak perlu login ke Google.</p>
      <fieldset className="mt-4 grid gap-4" disabled={sibuk}>
        <button className="tombol" onClick={() => pilih('aktif')}>Akun 1 · 5 cerita dan kustom nama</button>
        <button className="tombol polos" onClick={() => pilih('kosong')}>Akun 2 · Belum beli</button>
        <button className="tombol polos" onClick={() => pilih('satuan')}>Akun 3 · Punya 1 cerita</button>
        <button className="tombol polos" onClick={() => pilih('nama')}>Akun 4 · Nama di layar</button>
        <button className="tombol polos" onClick={() => pilih('siap')}>Akun 5 · Sapaan siap</button>
        <button className="tombol polos" onClick={() => pilih('kedaluwarsa')}>Masa main habis</button>
        <button className="tombol polos" onClick={() => pilih('gagal')}>Coba saat internet putus</button>
        <button className="min-h-11 cursor-pointer underline" onClick={() => {
          dialog.current?.close()
          setPesan('Login dibatalkan.')
        }}>Batal</button>
      </fieldset>
    </dialog>
    {pesan && <p role="status">{pesan}</p>}
  </>
}
