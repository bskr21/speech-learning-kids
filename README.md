# Petualangan Kata

Game mengetik dan membaca untuk anak usia 3–8 tahun bersama Kiko (kancil) dan Bubu (burung hantu).

## Pilih cerita

Beranda menampilkan empat sampul. **Berburu Kue** adalah Cerita 1. **Layangan Merah** adalah Cerita 2. **Paus Kecil** adalah Cerita 3. [Bintang Kecil](docs/cerita-berikutnya.md) adalah Cerita 4.

- Klik sampul cerita untuk mulai, melanjutkan aksi pertama yang belum selesai, atau mengulang dari awal setelah sembilan aksi tuntas. Peta aksi di `/main`, `/main/layangan`, `/main/paus`, dan `/main/bintang` memungkinkan anak memilih rintangan tertentu. Tautan `/main#ketik` tetap memulai perkenalan.
- Beranda dan peta bisa dibuka dalam kedua orientasi. Bermainlah dalam posisi mendatar. Saat layar tegak, permainan dan suara berhenti sementara. Putar kembali untuk melanjutkan dari huruf yang sama.
- Progres disimpan di `pk:progres` untuk Berburu Kue, `pk:progres:layangan` untuk Layangan Merah, `pk:progres:paus` untuk Paus Kecil, dan `pk:progres:bintang` untuk Bintang Kecil pada peramban ini. Satu aksi yang sudah selesai bernilai satu bintang. Kata latihan lama tetap tersimpan dan tidak memengaruhi hitungan. Huruf dalam aksi yang belum selesai tidak tersimpan setelah memuat ulang.
- Setiap adegan menampilkan dialog sebelum kata dan papan ketik muncul otomatis. **Lanjut** mempercepat dialog. Gunakan keyboard fisik atau papan ketik di layar.
- Dalam Berburu Kue, setelah perkenalan, kamera menyusuri lintasan sampai ke kue di bendera merah lalu kembali ke Kiko dan Bubu. Jika pengurangan gerak aktif, tujuan ditampilkan tanpa pergeseran kamera.
- Ketik **DORONG** sekali agar batu menggelinding, **LOMPAT** untuk melewati balok, lalu **JEMBATAN** untuk memasang delapan papan. Setelah melewati kucing tidur, hidupkan kincir dan buka kunci lift. Naik ke puncak, lari ke bendera lalu menari di pesta kue stroberi.
- Di [Layangan Merah](docs/cerita-berikutnya.md), ikuti benang sampai ke pohon jambu, pindahkan ulat, dan terbangkan lagi layangan. Ketik sembilan kata dari **CARI** sampai **TERBANGKAN**. Di perayaan, **MAIN LAGI** memulai kembali cerita yang sama dan **KELUAR** membuka beranda.
- Di **Bintang Kecil**, bantu bintang jatuh kembali ke ekor Kelinci Langit. Panduan, dialog, dan bacaan berupa teks. Ketikan dan dua goyangan ekor diiringi nada Web Audio.
- Di [Paus Kecil](docs/cerita-berikutnya.md), ikuti tiga riak hingga bertemu Ibu. Dialog, arahan huruf, ejaan, dan bacaan berupa teks. Nada keluarga paus dibuat langsung oleh Web Audio. Rekaman dan instruksi lisan di bawah hanya berlaku untuk Cerita 1 dan 2.
- Satu bintang diberikan per rintangan. Salah ketik tidak mengurangi progres. Sejak kesalahan pertama, panduan menyebut huruf yang ditekan dan huruf yang dicari. Jika benar, Ken mendengar hurufnya dan arahan berikutnya. Lima koreksi dan sepuluh pujian diacak terpisah. Panduan menghindari pengulangan berturut-turut, termasuk saat anak mengetik cepat. Hanya **Petunjuk** yang menyorot tombol sampai ketikan berikutnya.
- Setelah “Berhasil! Ayo ikuti aku mengeja!”, panduan membaca ulang kata per huruf, per suku kata, lalu dalam kalimat. Ada jeda 650 ms antarbagian saat membaca bersama.
- Rekaman Dayyana dari ElevenLabs ada di `src/data/dayyana.mp3` dan `src/data/layangan.mp3` dengan indeks dalam milidetik di `src/data/suara.ts`. Dialog, nama, dan instruksi dalam rekaman harus disesuaikan bersama teks di `src/data/aksi.ts`, `src/data/layangan.ts`, `src/lib/panduan.ts`, dan `src/lib/bacaan.ts`. Jalur Aksi tidak memerlukan mikrofon atau akses API ElevenLabs ketika dimainkan.
- Huruf kapital dan kecil sama-sama diterima. Menahan tombol tidak mengisi huruf berikutnya. Tekan jeda atau putar ke posisi tegak untuk beristirahat.

## Pengembangan
```
npm install
npm run dev      # dev server
npm test         # vitest
npm run build    # produksi ke dist/
```
Mode TV (LG webOS) ditunda; kode memakai `rem`, fokus keyboard jelas, dan target klik besar agar mudah diadaptasi.
