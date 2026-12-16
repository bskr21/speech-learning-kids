import type { ReactNode } from 'react'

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
      <p>Pengaturan (huruf kapital/kecil, suara) dan progres (kata yang selesai, bintang) disimpan di peramban perangkat Anda lewat <code>localStorage</code>. Data ini tidak dikirim ke server kami dan bisa dihapus lewat pengaturan peramban.</p>
      <H>Mikrofon dan suara</H>
      <p>Audio tidak dikirim ke server kami dan tidak direkam oleh game. Fitur pengenalan suara memakai layanan bawaan peramban. Pada beberapa peramban (misalnya Chrome) audio dapat diproses oleh penyedia peramban tersebut. Anda dapat menolak izin mikrofon dan tetap bermain dengan tombol atau pilihan gambar.</p>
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
      <p>Game disediakan apa adanya. Pengenalan suara bisa keliru, terutama pada suara anak kecil, sehingga ada cara menjawab lain.</p>
      <H>Perubahan</H>
      <p>Ketentuan dapat diperbarui sewaktu-waktu.</p>
    </Halaman>
  )
}
