import { judulCerita } from '../data/cerita'

const faq = [
  ['Untuk usia berapa?', 'Dirancang untuk anak usia 3–8 tahun. Kata dipilih dari yang pendek dan sehari-hari.'],
  ['Apakah ini terapi wicara?', 'Bukan. Ini game belajar yang menyenangkan. Jika Anda khawatir dengan perkembangan bicara anak, hubungi terapis wicara atau dokter anak.'],
  ['Bagaimana kalau anak kesulitan?', 'Pilih Petunjuk untuk menyorot satu huruf. Ulangi memutar panduan suara. Salah ketik tidak mengurangi progres.'],
  ['Mengapa ada pilihan HURUF KAPITAL?', 'Sebagian anak yang baru belajar membaca lebih mudah mengenali huruf kapital. Anda bisa mengubahnya di Pengaturan.'],
  ['Apakah suara anak direkam?', 'Tidak. Anak cukup mengetik di layar atau pada papan ketik fisik.'],
]

export default function OrangTua() {
  return (
    <div className="max-w-3xl py-4">
      <title>Untuk Orang Tua · Petualangan Kata</title>
      <h1 className="font-judul text-3xl font-extrabold">Untuk orang tua</h1>

      <section aria-labelledby="mengapa" className="mt-5">
        <h2 id="mengapa" className="font-judul text-2xl font-extrabold">Cara mendampingi anak</h2>
        <p className="mt-2 text-lg">
          Pilih {judulCerita} bersama anak, lalu putar layar ke posisi mendatar. Dengarkan Kiko dan Bubu, lalu ajak anak mencari huruf satu per satu.
          Setelah beristirahat, pilih Lanjut di beranda atau pilih aksi tertentu dari Peta aksi.
        </p>
      </section>

      <section aria-labelledby="siapa" className="mt-6">
        <h2 id="siapa" className="font-judul text-2xl font-extrabold">Cocok untuk siapa?</h2>
        <ul className="mt-2 list-disc space-y-1 pl-6 text-lg">
          <li>Anak yang sedang belajar mengenal huruf dan mengetik kata.</li>
          <li>Keluarga yang ingin kegiatan bahasa Indonesia yang ringan di rumah.</li>
          <li>Guru PAUD yang butuh aktivitas kelompok kecil.</li>
        </ul>
      </section>

      <section aria-labelledby="faq" className="mt-6">
        <h2 id="faq" className="font-judul text-2xl font-extrabold">Pertanyaan orang tua</h2>
        <div className="mt-3 space-y-3">
          {faq.map(([q, a]) => (
            <details key={q} className="kartu p-4">
              <summary className="min-h-11 cursor-pointer py-2 text-lg font-bold">{q}</summary>
              <p className="pb-2 text-lg">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
