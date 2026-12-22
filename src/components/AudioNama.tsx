import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { buatAudio, klipNama, layananAudio } from '../lib/audioNama'
import { useAkses } from '../lib/AksesProvider'
import { simulasi } from '../lib/layanan'
import { validasiNama } from '../lib/nama'
import { penawaran, rupiah } from '../lib/penawaran'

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
    <p role="alert">Akun atau status audio berubah. Periksa kembali sebelum melanjutkan.</p>
    <button className="tombol mt-3" onClick={() => cobaLagi()}>Periksa akun</button>
  </div>
  return <form onSubmit={e => { e.preventDefault(); mulai() }} noValidate>
    <fieldset className="form-masukan" disabled={sibuk}>
      {simulasi && <div>
        <p>Gunakan nama fiktif. Simulasi selalu memutar contoh “Awan Biru” dan “Awan”. Nama yang diketik tidak dikirim.</p>
        <button type="button" className="min-h-11 cursor-pointer font-bold underline" onClick={() => ubah('Awan Biru', 'Awan')}>Isi nama contoh</button>
      </div>}
      <label>Nama lengkap
        <input required ref={nama} autoComplete="off" spellCheck={false} placeholder="Contoh, Awan Biru"
          value={lengkap} onChange={e => ubah(e.target.value, panggilan)} />
      </label>
      <label>Nama panggilan untuk audio
        <input required ref={pendek} autoComplete="off" spellCheck={false} placeholder="Contoh, Awan"
          value={panggilan} onChange={e => ubah(lengkap, e.target.value)} />
      </label>
      <p>Periksa ejaan. Satu pembelian untuk satu pasang nama. Pembuatan audio di ElevenLabs diperkirakan 1–2 menit.</p>
      <label className="izin-audio">
        <input type="checkbox" required checked={setuju} onChange={e => setSetuju(e.target.checked)} />
        {simulasi ? 'Saya wali dan sudah memeriksa kedua nama contoh.' :
          'Saya wali dan menyetujui pengiriman kedua nama ke ElevenLabs untuk membuat audio.'}
      </label>
      {pesan && <p role="alert">{pesan}</p>}
      <button className="tombol" disabled={!setuju || sibuk}>{sibuk ? 'Mengirim…' : simulasi ? 'Simulasikan pembuatan audio' : 'Buat audio'}</button>
    </fieldset>
  </form>
}

export default function AudioNama({ dipilih, pilih }: { dipilih: boolean, pilih: (nilai: boolean) => void }) {
  const { akses, cobaLagi } = useAkses()
  const { hash } = useLocation()
  const judul = useRef<HTMLHeadingElement>(null)
  const akun = akses.status === 'siap' ? akses : undefined
  const status = akun?.audio
  useEffect(() => {
    if (hash === '#audio' && akun) {
      judul.current?.focus({ preventScroll: true })
      judul.current?.scrollIntoView({ block: 'start' })
    }
  }, [hash, akun?.idAkun, akses.status])
  if (!akun) return null
  return <section className="audio-nama" aria-labelledby="audio">
    <h2 ref={judul} id="audio" tabIndex={-1}>Audio nama</h2>
    <p>Satu sapaan untuk semua cerita yang dibeli dengan akun ini.</p>
    {!status ? <>
      <label className="pilih-judul my-2">
        <input type="checkbox" checked={dipilih} onChange={e => pilih(e.target.checked)} />
        <span>Tambah audio nama</span><strong className="ml-auto">{rupiah(penawaran.hargaAudio)}</strong>
      </label>
      <p>Isi 1 nama lengkap dan 1 nama panggilan setelah membayar. ElevenLabs perlu sekitar 1–2 menit untuk membuat audio.</p>
    </> : !layananAudio ? <p>Layanan audio belum tersedia.</p>
      : status === 'diproses' ? <>
        <p role="status" className="my-3 font-extrabold">{simulasi && 'Simulasi · '}Audio sedang dibuat. Biasanya 1–2 menit.</p>
        <p>Anda bisa tetap bermain. Status diperbarui otomatis. Cek lagi di Atur nama.</p>
        <button className="min-h-11 cursor-pointer font-bold underline" onClick={() => cobaLagi()}>Cek status</button>
      </> : status === 'siap' ? <>
        <p role="status" className="my-3 font-extrabold">{simulasi ? 'Audio contoh siap.' : 'Audio siap.'} Pilih tombol suara di cerita yang dibeli.</p>
        <audio aria-label="Dengarkan sapaan nama" controls preload="none" className="w-full" src={klipNama} />
      </> : akun.idAkun && <>
        {status === 'gagal' && <p role="alert">Audio belum berhasil dibuat. Silakan coba lagi tanpa membeli ulang.</p>}
        <FormAudio key={akun.idAkun} idAkun={akun.idAkun} />
      </>}
  </section>
}
