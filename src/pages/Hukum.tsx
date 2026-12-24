import type { ReactNode } from 'react'
import { layananAudio } from '../lib/audioNama'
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
      <p>Browser Anda menyimpan pilihan huruf, nama panggilan jika diisi, kata yang selesai, dan bintang. Kami tidak menerima data ini. Anda bisa menghapusnya lewat pengaturan browser, misalnya Chrome atau Safari.</p>
      {tersedia && <>
        <H>Akun orang tua dan masukan</H>
        {simulasi ? <p>Di versi uji, browser mengingat akun contoh yang dipilih selama 30 menit. Pilihan cerita dan jumlah pembayaran uji dikirim ke server simulasi. Browser menyimpan hingga 12 pesanan uji terakhir per akun selama 30 menit sejak perubahan terakhir. Saat Anda mencoba mengirim masukan, kami hanya menerima tanda bahwa tombol kirim sudah ditekan. Komentar dan email tetap di browser Anda.</p> :
          <p>Saat Anda masuk dengan Google, kami memakai cookie untuk mengenali akun dan mengecek cerita yang bisa dimainkan serta riwayat pembelian Anda. Email Anda muncul di bagian akun. Jika HP atau komputer dipakai bersama, pilih Keluar setelah selesai.</p>}
        {!simulasi && <p>Anda dapat memberi masukan tanpa masuk. Kami menerima kategori, komentar serta cerita dan misi jika dipilih. Email balasan hanya dikirim jika Anda mengisinya.</p>}
        <p>Jangan sertakan nama atau data pribadi anak. Isian yang belum terkirim akan hilang saat Anda meninggalkan halaman.</p>
      </>}
      <H>Mikrofon dan suara</H>
      <p>Panduan tersedia sebagai teks dan sebagian juga sebagai suara. Nama untuk teks tersimpan terpisah dari audio. Permainan tidak meminta izin mikrofon atau merekam suara anak.</p>
      {layananAudio && <p>{simulasi
        ? 'Simulasi memakai rekaman contoh. Nama lengkap dan panggilan yang Anda ketik untuk sapaan tidak dikirim atau disimpan. Server uji mencatat pilihan pembelian, waktu mulai dan status sapaan di cookie selama 30 menit.'
        : 'Saat wali menyetujui pembuatan audio, server menyimpan nama lengkap dan panggilan di akun. Hanya nama panggilan yang dikirim ke layanan suara untuk membuat sapaan di cerita yang dibeli. Nama dan rekaman tetap tersimpan di akun saat sapaan dinonaktifkan. Anda bisa menghapus keduanya lewat Atur Nama Sapaan.'}</p>}
      <H>Pelacakan</H>
      <p>Kami tidak memakai layanan pihak lain untuk melacak aktivitas atau menampilkan iklan.</p>
      <H>Anak-anak</H>
      <p>Sebaiknya orang tua atau wali menemani anak saat bermain.</p>
      <H>Perubahan</H>
      <p>Jika kebijakan ini berubah, halaman ini akan diperbarui.</p>
    </Halaman>
  )
}

export function Ketentuan() {
  return (
    <Halaman judul="Ketentuan Penggunaan">
      <H>Siapa yang boleh bermain</H>
      <p>Game ini untuk anak-anak yang didampingi orang tua atau wali.</p>
      <H>Tujuan permainan</H>
      <p>Anak bisa berlatih membaca dan mengetik lewat permainan ini. Permainan ini tidak menggantikan terapi wicara atau saran tenaga kesehatan.</p>
      <H>Tanpa jaminan</H>
      <p>Game disediakan apa adanya.</p>
      <H>Perubahan</H>
      <p>Kami bisa mengubah ketentuan ini kapan saja.</p>
    </Halaman>
  )
}
