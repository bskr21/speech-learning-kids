import { useRef, useState } from 'react'
import SapaanSiap from './SapaanSiap'
import { buatAudio, klipNama, layananAudio } from '../lib/audioNama'
import { useAkses } from '../lib/AksesProvider'
import { simulasi } from '../lib/layanan'
import { validasiNama } from '../lib/nama'

function FormAudio({ idAkun }: { idAkun: string }) {
  const { cobaLagi } = useAkses()
  const [lengkap, setLengkap] = useState('')
  const [panggilan, setPanggilan] = useState('')
  const [setuju, setSetuju] = useState(false)
  const [pesan, setPesan] = useState('')
  const [periksa, setPeriksa] = useState(false)
  const [sibuk, setSibuk] = useState(false)
  const kunci = useRef('')
  const kirim = useRef(false)
  const nama = useRef<HTMLInputElement>(null)
  const pendek = useRef<HTMLInputElement>(null)

  function ubah(a: string, b: string) {
    setLengkap(a)
    setPanggilan(b)
    setSetuju(false)
    setPesan('')
    kunci.current = ''
  }

  async function mulai() {
    if (kirim.current || !setuju) return
    for (const [ref, hasil] of [[nama, validasiNama(lengkap, 'lengkap')], [pendek, validasiNama(panggilan)]] as const) {
      if (hasil.salah) {
        setPesan(hasil.salah)
        ref.current?.focus()
        return
      }
    }
    kirim.current = true
    setSibuk(true)
    try {
      kunci.current ||= crypto.randomUUID()
      const hasil = await buatAudio(idAkun, lengkap, panggilan, kunci.current)
      if (hasil === 'periksa') {
        setPeriksa(true)
        return
      }
      cobaLagi()
    } catch {
      setPesan('Belum ada konfirmasi. Cek koneksi lalu coba lagi.')
      kirim.current = false
      setSibuk(false)
    }
  }

  if (periksa) return <div className="mt-3">
    <p role="alert">Akun atau status sapaan berubah. Periksa kembali sebelum melanjutkan.</p>
    <button className="tombol mt-3" onClick={() => cobaLagi()}>Periksa akun</button>
  </div>
  return <form onSubmit={e => { e.preventDefault(); mulai() }} noValidate>
    <fieldset className="form-masukan" disabled={sibuk}>
      {simulasi && <div>
        <p>Gunakan nama contoh. Simulasi memutar sapaan “Kenzra” dan “Ken”. Isian Anda tidak dikirim.</p>
        <button type="button" className="min-h-11 cursor-pointer font-bold underline" onClick={() => ubah('Kenzra', 'Ken')}>Isi nama contoh</button>
      </div>}
      <label>Nama lengkap
        <input required ref={nama} autoComplete="off" spellCheck={false} placeholder="Contoh, Kenzra"
          value={lengkap} onChange={e => ubah(e.target.value, panggilan)} />
      </label>
      <label>Nama panggilan
        <input required ref={pendek} autoComplete="off" spellCheck={false} placeholder="Contoh, Ken"
          value={panggilan} onChange={e => ubah(lengkap, e.target.value)} />
      </label>
      <p>Periksa ejaan. Satu pembelian untuk satu pasang nama. Sapaan biasanya siap dalam 1–2 menit.</p>
      <label className="izin-audio">
        <input type="checkbox" required checked={setuju} onChange={e => setSetuju(e.target.checked)} />
        {simulasi ? 'Saya wali dan sudah memeriksa kedua nama contoh.' :
          'Saya wali dan menyetujui penyimpanan kedua nama di akun serta pengiriman nama panggilan ke layanan suara untuk membuat sapaan.'}
      </label>
      {pesan && <p role="alert">{pesan}</p>}
      <button className="tombol" disabled={!setuju || sibuk}>{sibuk ? 'Mengirim…' : simulasi ? 'Simulasikan pembuatan sapaan' : 'Buat sapaan'}</button>
    </fieldset>
  </form>
}

export default function AudioNama() {
  const { akses, cobaLagi } = useAkses()
  if (akses.status !== 'siap' || !akses.audio || !akses.idAkun) return null
  const status = akses.audio
  return <div className="sapaan">
    {!layananAudio ? <p>Layanan sapaan belum tersedia.</p>
      : status === 'diproses' ? <>
        <p role="status" className="my-3 font-extrabold">{simulasi && 'Simulasi · '}Sapaan sedang dibuat. Biasanya 1–2 menit.</p>
        <p>Anda bisa tetap bermain. Status diperbarui otomatis.</p>
        <button className="min-h-11 cursor-pointer font-bold underline" onClick={() => cobaLagi()}>Cek status</button>
      </> : status === 'siap' && akses.sapaan ?
        <SapaanSiap key={akses.idAkun + ':' + akses.sapaan.id} idAkun={akses.idAkun}
          idSapaan={akses.sapaan.id} digunakan={akses.sapaan.digunakan} />
      : status === 'siap' ? <>
        <p role="status" className="my-3 font-extrabold">{simulasi ? 'Sapaan contoh siap.' : 'Sapaan siap.'} Pilih tombol suara di cerita yang dibeli.</p>
        <audio aria-label="Dengarkan sapaan nama" controls preload="none" className="w-full" src={klipNama} />
      </> : <>
        {status === 'gagal' && <p role="alert">Sapaan belum berhasil dibuat. Silakan coba lagi tanpa membeli ulang.</p>}
        <FormAudio key={akses.idAkun} idAkun={akses.idAkun} />
      </>}
  </div>
}
