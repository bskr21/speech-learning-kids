import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { semuaCerita } from '../data/cerita'
import { isiMasukan, kategori, kirimMasukan, simulasi, tersedia } from '../lib/layanan'

export default function Masukan({ awal }: { awal?: number }) {
  const [nomor, setNomor] = useState(awal)
  const cerita = semuaCerita.find(c => c.nomor === nomor)
  const [status, setStatus] = useState<'awal' | 'mengirim' | 'gagal' | 'selesai'>('awal')
  const permintaan = useRef('')
  const sibuk = useRef(false)
  const judul = useRef<HTMLHeadingElement>(null)

  async function kirim(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!tersedia || sibuk.current) return
    const form = event.currentTarget
    const data = isiMasukan(new FormData(form))
    if (!data) return
    sibuk.current = true
    setStatus('mengirim')
    try {
      permintaan.current ||= crypto.randomUUID()
      await kirimMasukan(data, permintaan.current)
      permintaan.current = ''
      setStatus('selesai')
      judul.current?.focus()
    } catch {
      setStatus('gagal')
    } finally {
      sibuk.current = false
    }
  }

  return <section aria-labelledby="masukan" className="kartu p-5 sm:p-7">
    <h2 ref={judul} tabIndex={-1} id="masukan">Beri masukan</h2>
    {!tersedia ? <p>Pengiriman masukan belum tersedia di versi ini.</p>
      : status === 'selesai' ? <div className="mt-3 space-y-4">
        <p role="status">{simulasi ? 'Uji kirim berhasil. Komentar dan email tetap di browser Anda.' : 'Terima kasih! Masukan Anda sudah kami terima.'}</p>
        <button className="tombol polos" onClick={() => {
          setStatus('awal')
          setNomor(awal)
          judul.current?.focus()
        }}>Tulis masukan lain</button>
      </div> : <>
        <p id="ingat">Anda tidak perlu login. Jangan tulis nama, sekolah, atau data pribadi anak.</p>
        <form onSubmit={kirim} onChange={() => {
          permintaan.current = ''
          setStatus('awal')
        }}>
          <fieldset className="form-masukan" disabled={status === 'mengirim'}>
            <label>Kategori
              <select name="kategori" required defaultValue="">
                <option value="" disabled>Pilih kategori</option>
                {kategori.map(k => <option key={k}>{k}</option>)}
              </select>
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label>Cerita (boleh kosong)
                <select name="cerita" value={nomor || ''} onChange={e => setNomor(Number(e.target.value))}>
                  <option value="">Semua cerita</option>
                  {semuaCerita.map(c => <option key={c.nomor} value={c.nomor}>{c.judul}</option>)}
                </select>
              </label>
              <label>Misi (boleh kosong)
                <select key={nomor} name="misi" disabled={!cerita}>
                  <option value="">{cerita ? 'Semua misi' : 'Pilih cerita dulu'}</option>
                  {cerita?.aksi.map((a, i) => <option key={a.kata} value={a.kata}>{i + 1}. {a.kata.toUpperCase()}</option>)}
                </select>
              </label>
            </div>
            <label>Komentar
              <textarea name="komentar" aria-describedby="ingat" maxLength={1000} required rows={4}
                onInput={e => e.currentTarget.setCustomValidity(e.currentTarget.value.trim() ? '' : 'Tulis komentar Anda.')} />
            </label>
            <label>Email orang tua untuk balasan (boleh kosong)
              <input type="email" name="email" autoComplete="off" maxLength={254} pattern=".+@.+\..+" title="Gunakan alamat lengkap seperti orangtua@example.com" />
            </label>
            {simulasi && <p>Di versi uji, komentar dan email tidak dikirim.</p>}
            {status === 'gagal' && <p role="alert" className="font-bold text-red-900">Kami belum bisa memastikan masukan sudah diterima. Cek internet Anda, lalu coba lagi.</p>}
            <div className="flex flex-wrap items-center gap-4">
              <button className="tombol">{status === 'mengirim' ? 'Mengirim…' : status === 'gagal' ? 'Coba lagi' : 'Kirim masukan'}</button>
              <Link className="underline" to="/privasi">Privasi</Link>
            </div>
          </fieldset>
        </form>
      </>}
  </section>
}
