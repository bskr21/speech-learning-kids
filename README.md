# Petualangan Kata

Game bicara untuk anak usia 3–8 tahun, seluruhnya berbahasa Indonesia. Ucapkan kata bersama Kiko (kancil) dan Bubu (burung hantu).

## Bermain dalam posisi mendatar

Buka `/main` di jendela yang lebih lebar daripada tinggi. Saat layar tegak, permainan disembunyikan, suara dan mikrofon dihentikan. Putar kembali untuk melanjutkan soal dan huruf yang sama. Memuat ulang halaman hanya memulihkan progres kata yang sudah selesai.

- **Jalur Aksi** berisi sembilan tantangan, dari *lari* sampai *menyeberang*. Pilih *lompat*, ketuk Ucapkan lalu katakan “lompat” untuk membantu Kiko dan Bubu melewati balok. Ulangi gerakan tidak menambah bintang.
- **Eja huruf** tersedia untuk sembilan aksi dan 30 kata Pesta Lentera. Ketuk Ucapkan untuk satu huruf setiap kali, atau pilih huruf yang disorot dari tiga tombol. Misalnya, ucapkan “el” untuk L. Tanda hubung pada *kupu-kupu* dilewati otomatis.
- Mikrofon hanya aktif saat diminta. Tanpa pengenalan suara, gunakan tombol “Aku sudah bilang” bersama pendamping atau pilih huruf.

## Fitur
- Halaman: Beranda, Main, Orang Tua, Pengaturan, Privasi, Ketentuan
- **Pesta Lentera** di `/main` memiliki tiga wilayah, masing-masing berisi dua tahap dengan lima kata. Pemain bebas memilih tahap. Peta menandai tahap pertama yang belum tuntas.
- Satu jawaban berhasil memberi satu bintang dan satu langkah. Dua percobaan yang belum berhasil membuka tombol Lewati. Di akhir ronde, anak bisa berlatih lagi khusus untuk kata yang dilewati.
- Enam lentera dikumpulkan dari 30 kata berbeda. Peta memakai progres lama di `pk:progres` dan melanjutkan kata yang belum selesai. Main ulang tetap memberi bintang.
- Cerita, kata, dan kalimat contoh dapat didengarkan dengan sintesis suara `id-ID` jika tersedia. Nada permainan dibuat dengan Web Audio. Tombol suara di peta dan pengaturan mengendalikan keduanya.
- Pengaturan teks **huruf kecil / HURUF KAPITAL** (pencocokan suara tidak terpengaruh)
- Ronde Pesta Lentera mendukung mikrofon (Web Speech `id-ID`), tombol "Aku sudah bilang", pilih gambar, dan eja huruf.
- Tanpa backend, tanpa analitik; PWA dasar; WCAG 2.2 AA; `prefers-reduced-motion`

## Pengembangan
```
npm install
npm run dev      # dev server
npm test         # vitest
npm run build    # produksi ke dist/
```
Mode TV (LG webOS) ditunda; kode memakai `rem`, fokus keyboard jelas, dan target klik besar agar mudah diadaptasi.
