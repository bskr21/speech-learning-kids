# Petualangan Kata

Game mengetik dan membaca untuk anak usia 3–8 tahun bersama Kiko (kancil) dan Bubu (burung hantu).

## Pilih cerita

Beranda menampilkan empat sampul. **Berburu Kue** adalah Cerita 1. Tiga sampul lain menampilkan [draf cerita berikutnya](docs/cerita-berikutnya.md) dengan penanda “Segera hadir”.

- Klik gambar Berburu Kue untuk mulai, melanjutkan aksi pertama yang belum selesai, atau mengulang dari awal setelah sembilan aksi tuntas. Peta aksi di `/main` memungkinkan anak memilih rintangan tertentu. Tautan `/main#ketik` tetap memulai perkenalan.
- Beranda dan peta bisa dibuka dalam kedua orientasi. Bermainlah dalam posisi mendatar. Saat layar tegak, permainan dan suara berhenti sementara. Putar kembali untuk melanjutkan dari huruf yang sama.
- Progres disimpan di `pk:progres` pada peramban ini. Satu aksi yang sudah selesai bernilai satu bintang. Kata latihan lama tetap tersimpan dan tidak memengaruhi hitungan. Huruf dalam aksi yang belum selesai tidak tersimpan setelah memuat ulang.
- Setiap adegan menampilkan dialog sebelum kata dan papan ketik muncul otomatis. **Lanjut** mempercepat dialog. Gunakan keyboard fisik atau papan ketik di layar.
- Setelah perkenalan, kamera menyusuri lintasan sampai ke kue di bendera merah lalu kembali ke Kiko dan Bubu. Jika pengurangan gerak aktif, tujuan ditampilkan tanpa pergeseran kamera.
- Ketik **DORONG** sekali agar batu menggelinding, **LOMPAT** untuk melewati balok, lalu **JEMBATAN** untuk memasang delapan papan. Setelah melewati kucing tidur, hidupkan kincir dan buka kunci lift. Naik ke puncak, lari ke bendera lalu menari di pesta kue stroberi.
- Satu bintang diberikan per rintangan. Salah ketik tidak mengurangi progres. Sejak kesalahan pertama, panduan menyebut huruf yang ditekan dan huruf yang dicari. Jika benar, Ken mendengar hurufnya dan arahan berikutnya. Lima koreksi dan sepuluh pujian diacak terpisah. Panduan menghindari pengulangan berturut-turut, termasuk saat anak mengetik cepat. Hanya **Petunjuk** yang menyorot tombol sampai ketikan berikutnya.
- Setelah “Berhasil! Ayo ikuti aku mengeja!”, panduan membaca ulang kata per huruf, per suku kata, lalu dalam kalimat. Ada jeda 650 ms antarbagian saat membaca bersama.
- Rekaman Dayyana dari ElevenLabs ada di `src/data/dayyana.mp3` dengan indeks dalam milidetik di `src/data/suara.ts`. Dialog, nama, dan instruksi dalam rekaman harus disesuaikan bersama teks di `src/data/aksi.ts`, `src/lib/panduan.ts`, dan `src/lib/bacaan.ts`. Jalur Aksi tidak memerlukan mikrofon atau akses API ElevenLabs ketika dimainkan.
- Huruf kapital dan kecil sama-sama diterima. Menahan tombol tidak mengisi huruf berikutnya. Tekan jeda atau putar ke posisi tegak untuk beristirahat.

## Pengembangan
```
npm install
npm run dev      # dev server
npm test         # vitest
npm run build    # produksi ke dist/
```
Mode TV (LG webOS) ditunda; kode memakai `rem`, fokus keyboard jelas, dan target klik besar agar mudah diadaptasi.
