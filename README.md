# Petualangan Kata

Game mengetik dan membaca untuk anak usia 3–8 tahun bersama Kiko (kancil) dan Bubu (burung hantu).

## Bermain dalam posisi mendatar

Buka `/main` di jendela yang lebih lebar daripada tinggi. Saat layar tegak, permainan disembunyikan, suara dan mikrofon dihentikan. Putar kembali untuk melanjutkan soal dan huruf yang sama. Memuat ulang halaman hanya memulihkan progres kata yang sudah selesai.

- Pilih **Main** di beranda untuk mendengar perkenalan Kiko dan Bubu di Jalur Aksi. Setiap adegan menampilkan dialog sebelum kata dan papan ketik muncul otomatis. **Lanjut** mempercepat dialog. Gunakan keyboard fisik atau papan ketik di layar.
- Ketik **DORONG** tiga kali agar batu menggelinding, **LOMPAT** untuk melewati balok, lalu **JEMBATAN** untuk memasang delapan papan. Setelah melewati kucing tidur, hidupkan kincir dan buka kunci lift. Naik ke puncak, lari ke bendera lalu menari di pesta kue stroberi.
- Satu bintang diberikan per rintangan. Salah ketik tidak mengurangi progres. Setelah dua kesalahan di posisi yang sama, panduan mengingatkan hurufnya. Hanya **Petunjuk** yang menyorot tombol sampai ketikan berikutnya.
- Rekaman Dayyana dari ElevenLabs ada di `src/data/dayyana.mp3` dengan indeks dalam milidetik di `src/data/suara.ts`. Dialog, nama, dan instruksi dalam rekaman harus disesuaikan bersama teks di `src/data/aksi.ts`. Jalur Aksi tidak memerlukan mikrofon atau akses API ElevenLabs ketika dimainkan.
- Huruf kapital dan kecil sama-sama diterima. Menahan tombol tidak mengisi huruf berikutnya. Tekan jeda atau putar ke posisi tegak untuk beristirahat.
- **Pesta Lentera** di peta tetap menyediakan 30 kata untuk latihan tambahan. Mode Eja huruf menerima keyboard, pilihan huruf, atau mikrofon opsional. Tanda hubung dilewati otomatis.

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
