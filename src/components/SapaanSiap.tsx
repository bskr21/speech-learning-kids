import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAkses } from '../lib/AksesProvider'
import { bacaSapaan, kelolaSapaan, klipNama, type Tindakan } from '../lib/audioNama'
import { penawaran, rupiah } from '../lib/penawaran'
import { simulasi } from '../lib/layanan'

interface Props {
  idAkun: string
  idSapaan: string
  digunakan: boolean
}

export default function SapaanSiap({ idAkun, idSapaan, digunakan }: Props) {
  const { cobaLagi } = useAkses()
  const navigasi = useNavigate()
  const dialog = useRef<HTMLDialogElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const kirim = useRef(false)
  const [nama, setNama] = useState<Awaited<ReturnType<typeof bacaSapaan>>>()
  const [gagal, setGagal] = useState(false)
  const [sibuk, setSibuk] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    bacaSapaan(idAkun, idSapaan, controller.signal).then(setNama, () => {
      if (!controller.signal.aborted) setGagal(true)
    })
    return () => controller.abort()
  }, [idAkun, idSapaan])

  async function ubah(tindakan: Tindakan) {
    if (kirim.current || !nama) return
    kirim.current = true
    setSibuk(true)
    audio.current?.pause()
    try {
      await kelolaSapaan(idAkun, idSapaan, tindakan, crypto.randomUUID())
      if (!audio.current) return
      if (tindakan === 'hapus') {
        navigasi('/orang-tua/paket#audio', { replace: true, state: { dihapus: idAkun } })
      } else {
        document.getElementById('atur-nama')?.focus({ preventScroll: true })
      }
      cobaLagi()
    } catch {
      dialog.current?.close()
      setGagal(true)
      setSibuk(false)
      kirim.current = false
    }
  }

  if (gagal) return <div role="alert">
    <p>Status nama belum bisa dipastikan. Periksa akun dan koneksi Anda.</p>
    <button className="tombol mt-3" onClick={() => cobaLagi()}>Cek status</button>
  </div>

  return <div className="grid gap-3">
    <div className={digunakan ? 'hasil-sapaan' : 'hasil-sapaan jeda'}>
      <h3 aria-live="polite" className="font-judul text-xl font-extrabold">
        <span aria-hidden="true">{digunakan ? '✓' : 'Ⅱ'}</span>
        {digunakan ? (simulasi ? 'Sapaan contoh siap.' : 'Sapaan siap.') : 'Nama tidak digunakan'}
      </h3>
      <p>{digunakan ? 'Sapaan ini aktif di semua cerita yang dibeli.' : 'Semua cerita memakai sapaan bawaan tanpa nama.'}</p>
      {nama ? <dl className="grid grid-cols-2 gap-3 wrap-anywhere">
        <div><dt>Nama lengkap</dt><dd>{nama.lengkap}</dd></div>
        <div><dt>Nama panggilan</dt><dd>{nama.panggilan}</dd></div>
      </dl> : <p role="status">Memuat nama…</p>}
      <audio ref={audio} aria-label="Dengarkan sapaan nama" controls preload="metadata" className="w-full min-w-0" src={klipNama} />
    </div>
    <p id="info-jeda">{digunakan ? 'Jika dinonaktifkan, nama tetap tersimpan dan bisa digunakan lagi gratis.' :
      'Nama dan rekaman tetap tersimpan. Aktifkan lagi tanpa biaya.'}</p>
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <button className={digunakan ? 'tombol polos' : 'tombol'} disabled={sibuk || !nama}
        aria-describedby="info-jeda" onClick={() => ubah(digunakan ? 'jeda' : 'aktifkan')}>
        {sibuk ? 'Menyimpan…' : digunakan ? 'Jangan gunakan nama' : 'Gunakan nama lagi'}
      </button>
      <button className="min-h-11 cursor-pointer font-bold text-[#982d23] underline" disabled={sibuk || !nama}
        aria-haspopup="dialog" onClick={() => { audio.current?.pause(); dialog.current?.showModal() }}>
        Hapus nama kustom
      </button>
    </div>
    <dialog ref={dialog} className="kartu m-auto max-h-[90dvh] w-[min(92vw,27rem)] p-6 text-tinta backdrop:bg-tinta/60"
      aria-labelledby="judul-hapus" aria-describedby="info-hapus" onCancel={e => { if (sibuk) e.preventDefault() }}>
      <h2 id="judul-hapus">Hapus nama kustom?</h2>
      <div id="info-hapus" className="space-y-3">
        <p>Nama lengkap, nama panggilan, dan rekaman sapaan akan dihapus permanen. Cerita yang dibeli tetap bisa dimainkan.</p>
        <p className="rounded-xl bg-[#ffe6d7] p-3 font-extrabold">Untuk membuat sapaan baru, Anda harus membayar {rupiah(penawaran.hargaAudio)} lagi.</p>
        <p>{digunakan ? 'Ingin berhenti sementara? Pilih Batal lalu pilih “Jangan gunakan nama”.' : 'Pilih Batal agar nama tetap tersimpan dan bisa diaktifkan lagi gratis.'}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-4">
        <button className="tombol polos" disabled={sibuk} onClick={() => dialog.current?.close()}>Batal</button>
        <button className="tombol koral" disabled={sibuk} onClick={() => ubah('hapus')}>{sibuk ? 'Menghapus…' : 'Ya, hapus permanen'}</button>
      </div>
    </dialog>
  </div>
}
