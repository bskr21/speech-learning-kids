import { useRef, useState } from 'react'
import { namaLokal, ubahNama } from '../lib/nama'
import type { Akses } from '../lib/akses'

export default function NamaPanggilan({ akses }: { akses: Akses }) {
  const [nama, setNama] = useState(() => namaLokal(akses))
  const [teks, setTeks] = useState(nama ?? '')
  const [pesan, setPesan] = useState('')
  const [salah, setSalah] = useState('')
  const input = useRef<HTMLInputElement>(null)

  function ubah(nilai: string | null) {
    const gagal = ubahNama(akses, nilai)
    setSalah(gagal ?? '')
    if (gagal) {
      setPesan('')
      input.current?.focus()
      return
    }
    const baru = namaLokal(akses)
    setNama(baru)
    setTeks(baru ?? '')
    setPesan(baru ? 'Nama tersimpan.' : 'Nama dihapus.')
    if (!baru) input.current?.focus()
  }

  return <form className="form-masukan" onSubmit={event => { event.preventDefault(); ubah(teks) }}>
    <p className="wrap-anywhere">Sapaan di layar <strong>{nama ? '“Hai, ' + nama + '!”' : '“Hai!”'}</strong></p>
    <label>Nama panggilan di layar
      <input ref={input} autoComplete="off" spellCheck={false} value={teks} aria-describedby="info-nama salah-nama"
        aria-invalid={!!salah} onChange={event => { setTeks(event.target.value); setSalah(''); setPesan('') }} />
    </label>
    <p id="info-nama">Gunakan 1–16 karakter. Hindari nama lengkap. Nama hanya tersimpan untuk akun ini di browser ini. Di HP baru, isi lagi namanya.</p>
    <div className="flex flex-wrap gap-4">
      <button className="tombol">{nama ? 'Simpan perubahan' : 'Simpan nama'}</button>
      {nama && <button type="button" className="min-h-11 cursor-pointer font-bold underline" onClick={() => ubah(null)}>Hapus nama di layar</button>}
    </div>
    <div><p id="salah-nama" role="alert">{salah}</p><p role="status">{pesan}</p></div>
  </form>
}
