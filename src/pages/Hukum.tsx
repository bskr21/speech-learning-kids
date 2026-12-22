import type { ReactNode } from 'react'
import { simulasi, tersedia } from '../lib/layanan'

function Halaman({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <article className="max-w-3xl space-y-4 py-4 text-lg">
      <title>{`${judul} · Petualangan Kata`}</title>
      <h1 className="font-judul text-3xl font-extrabold">{judul}</h1>
      {children}
    </article>
  )
}
const H = ({ children }: { children: ReactNode }) => <h2 className="pt-2 font-judul text-2xl font-extrabold">{children}</h2>

export function Privasi() {
  return (
    <Halaman judul="Kebijakan Privasi">
      <p>Petualangan Kata dibuat untuk anak-anak, jadi kami mengumpulkan data sesedikit mungkin.</p>
      <H>Yang kami simpan</H>
      <p>Pengaturan huruf, nama panggilan opsional, dan progres (kata yang selesai, bintang) disimpan di peramban perangkat Anda lewat <code>localStorage</code>. Data ini tidak dikirim ke server kami dan bisa dihapus lewat pengaturan peramban.</p>
      {tersedia && <>
        <H>Akun orang tua dan masukan</H>
        {simulasi ? <p>Ini simulasi. Peramban menyimpan pilihan akun uji dalam cookie sesi. Server uji hanya menerima penanda percobaan saat Anda mengirim masukan. Komentar dan email tidak dikirim.</p> :
          <p>Setelah orang tua masuk dengan Google, cookie sesi digunakan untuk memeriksa akses. Email akun ditampilkan agar Anda bisa mengenali akun yang aktif. Keluar setelah menggunakan perangkat bersama.</p>}
        {!simulasi && <p>Anda dapat memberi masukan tanpa masuk. Kami menerima kategori, komentar serta cerita dan misi jika dipilih. Email balasan hanya dikirim jika Anda mengisinya.</p>}
        <p>Jangan sertakan nama atau data pribadi anak. Isian yang belum terkirim akan hilang saat Anda meninggalkan halaman.</p>
      </>}
      <H>Mikrofon dan suara</H>
      <p>Panduan ditampilkan sebagai teks. Nama panggilan hanya muncul di layar. Permainan tidak meminta izin mikrofon atau merekam suara anak.</p>
      <H>Pelacakan</H>
      <p>Kami tidak memakai analitik atau iklan pihak ketiga.</p>
      <H>Anak-anak</H>
      <p>Kami menganjurkan anak bermain dengan pendampingan orang dewasa.</p>
      <H>Perubahan</H>
      <p>Jika kebijakan ini berubah, halaman ini akan diperbarui.</p>
    </Halaman>
  )
}

export function Ketentuan() {
  return (
    <Halaman judul="Ketentuan Penggunaan">
      <H>Siapa yang boleh memakai</H>
      <p>Game ini untuk anak-anak yang didampingi orang tua atau wali.</p>
      <H>Game belajar, bukan terapi</H>
      <p>Petualangan Kata adalah game belajar dan bukan pengganti terapi wicara atau saran tenaga kesehatan.</p>
      <H>Tanpa jaminan</H>
      <p>Game disediakan apa adanya.</p>
      <H>Perubahan</H>
      <p>Ketentuan dapat diperbarui sewaktu-waktu.</p>
    </Halaman>
  )
}
