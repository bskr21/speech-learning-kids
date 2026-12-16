const faq = [
  ['Untuk usia berapa?', 'Dirancang untuk anak usia 3–8 tahun. Kata dipilih dari yang pendek dan sehari-hari.'],
  ['Apakah ini terapi wicara?', 'Bukan. Ini game belajar yang menyenangkan. Jika Anda khawatir dengan perkembangan bicara anak, hubungi terapis wicara atau dokter anak.'],
  ['Bagaimana jika mikrofon tidak berfungsi?', 'Pilih cara menjawab lain: tombol "Aku sudah bilang" (dibantu orang dewasa) atau memilih gambar.'],
  ['Mengapa ada pilihan HURUF KAPITAL?', 'Sebagian anak yang baru belajar membaca lebih mudah mengenali huruf kapital. Anda bisa mengubahnya di Pengaturan.'],
  ['Apakah suara anak direkam?', 'Game tidak menyimpan rekaman. Namun pengenalan suara dikerjakan oleh peramban Anda dan bisa dikirim ke layanan penyedia peramban. Lihat halaman Privasi.'],
]

export default function OrangTua() {
  return (
    <div className="max-w-3xl py-4">
      <title>Untuk Orang Tua · Petualangan Kata</title>
      <h1 className="font-judul text-3xl font-extrabold">Untuk orang tua</h1>

      <section aria-labelledby="mengapa" className="mt-5">
        <h2 id="mengapa" className="font-judul text-2xl font-extrabold">Mengapa mengucapkan kata dengan lantang?</h2>
        <p className="mt-2 text-lg">
          Mengucapkan kata keras-keras melatih otot mulut, mengaitkan bunyi dengan gambar, dan membangun percaya diri berbicara.
          Sesi pendek 5 kata cocok untuk anak kecil. Dampingi anak, ulangi bersama, dan rayakan setiap usaha.
        </p>
      </section>

      <section aria-labelledby="siapa" className="mt-6">
        <h2 id="siapa" className="font-judul text-2xl font-extrabold">Cocok untuk siapa?</h2>
        <ul className="mt-2 list-disc space-y-1 pl-6 text-lg">
          <li>Anak yang sedang belajar mengenal dan mengucapkan kata.</li>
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
