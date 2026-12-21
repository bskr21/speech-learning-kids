# Petualangan Kata

Game mengetik dan membaca untuk anak usia 3–8 tahun bersama Kiko (kancil) dan Bubu (burung hantu).

## Pilih cerita

Rak di `/` mempertahankan ketujuh sampul berurutan. **Main gratis** menampilkan Berburu Kue dan Layangan Merah, keduanya berpanduan teks. **Cerita saya** menampilkan judul dengan hak aktif. Paus Kecil, Bintang Kecil, Kereta Cegukan, Konser Tetes Hujan, dan Surat untuk Naga berpanduan teks. Status terkunci mengantar orang tua ke penjelasan di `/orang-tua`.

### Pengujian hak akses

Build biasa memakai akses tamu. Jalankan `npm run dev -- --mode simulasi` atau `npm run build -- --mode simulasi` lalu `npm run preview` untuk mencoba data uji di `src/simulasi/rak.tsx`. Jangan gunakan mode simulasi di produksi.

1. Pilih **Sudah pernah beli?** atau **Untuk orang tua**, tentukan skenario, lalu **Coba di rak**. Pilihan disimpan di sesi tab. Tidak ada login, transaksi, atau pemulihan sungguhan.
2. Paket aktif membuka kelima cerita teks dan mengisi nama contoh Awan di akun uji lokal. Paket kedaluwarsa mengunci kembali tanpa menghapus bintang. Pada simulasi gagal, cerita gratis tetap tersedia dan **Coba lagi** memuat paket aktif.
3. Kembali ke tamu untuk menguji tautan langsung seperti `/main/paus#ketik`. Muat ulang rute memerlukan fallback SPA ke `index.html`.

### Integrasi berikutnya dengan WEB-BE

`AksesProvider` menerima fungsi asinkron `muat(signal)`. Adaptor sesi perlu memetakan hak dari server ke nomor cerita dengan status `aktif` atau `kedaluwarsa`. Tamu dan akun tanpa hak menghasilkan koleksi kosong. Kegagalan permintaan harus ditolak agar pengguna bisa mencoba lagi. Hasil adaptor berupa `{ koleksi, idAkun?, hakNama? }`. Hanya status `hakNama: "aktif"` dan ID internal yang valid mengizinkan pembacaan nama lokal `pk:nama:<idAkun>`. Hak nama tidak membuka judul. Nama sepanjang 1–16 karakter (huruf, tanda diakritik, spasi, apostrof, tanda hubung) tampil di peta, panel jeda dan sapaan atau ajakan misi. Nama kosong atau tidak valid kembali ke teks umum. Jangan masukkan nama ke URL, audio, analitik atau permintaan API. Pengaturan nama oleh orang tua menyusul di BLSS-337.

Saat login Google tersedia, hubungkan `/orang-tua?pulihkan` ke pemeriksaan pembelian untuk akun yang sama. Muat ulang hak setelah perubahan sesi, pembayaran, refund, atau masa aktif berakhir. Server harus memeriksa sesi, hak per cerita dan akses aset premium pada setiap permintaan. Saat ini bundel masih memuat aset, pemeriksaan di klien hanya mengatur navigasi. Bintang memakai penyimpanan lokal lama dan belum dipisahkan per akun.

Aset yang perlu dipindahkan ke penyimpanan privat sebelum penjualan mencakup naskah, jawaban, animasi, SVG adegan dan logika efek suara untuk judul 3–7. Semuanya masih dapat diambil lewat JavaScript publik di `/assets/index-*.js`, termasuk data dari `src/data/{paus,bintang,kereta,konser,naga}.ts` dan komponen `Teluk`, `Laut`, `Malam`, `Rasi`, `Kereta`, `Konser` dan `Naga`. Pisahkan sampul publik dari isi, lalu minta konten per judul melalui sesi tervalidasi atau URL berumur pendek setelah server mengecek hak.

### Bermain

- Klik sampul cerita untuk mulai, melanjutkan aksi pertama yang belum selesai, atau mengulang dari awal setelah sembilan aksi tuntas. Peta aksi setiap cerita yang dapat dimainkan memungkinkan anak memilih rintangan tertentu. Tautan `/main#ketik` tetap memulai perkenalan.
- Beranda dan peta bisa dibuka dalam kedua orientasi. Bermainlah dalam posisi mendatar. Saat layar tegak, permainan berhenti sementara. Putar kembali untuk melanjutkan dari huruf yang sama.
- Progres disimpan di `pk:progres` untuk Berburu Kue, `pk:progres:layangan` untuk Layangan Merah, `pk:progres:paus` untuk Paus Kecil, dan `pk:progres:bintang` untuk Bintang Kecil, serta kunci berakhiran `kereta`, `konser`, dan `naga` pada peramban ini. Satu aksi yang sudah selesai bernilai satu bintang. Kata latihan lama tetap tersimpan dan tidak memengaruhi hitungan. Huruf dalam aksi yang belum selesai tidak tersimpan setelah memuat ulang.
- Setiap adegan menampilkan dialog sebelum kata dan papan ketik muncul otomatis. **Lanjut** mempercepat dialog. Gunakan keyboard fisik atau papan ketik di layar.
- Dalam Berburu Kue, setelah perkenalan, kamera menyusuri lintasan sampai ke kue di bendera merah lalu kembali ke Kiko dan Bubu. Jika pengurangan gerak aktif, tujuan ditampilkan tanpa pergeseran kamera.
- Ketik **DORONG** sekali agar batu menggelinding, **LOMPAT** untuk melewati balok, lalu **JEMBATAN** untuk memasang delapan papan. Setelah melewati kucing tidur, hidupkan kincir dan buka kunci lift. Naik ke puncak, lari ke bendera lalu menari di pesta kue stroberi.
- Di [Layangan Merah](docs/cerita-berikutnya.md), ikuti benang sampai ke pohon jambu, pindahkan ulat, dan terbangkan lagi layangan. Ketik sembilan kata dari **CARI** sampai **TERBANGKAN**. Di perayaan, pilih judul berikutnya yang boleh dimainkan, **Main lagi** untuk mengulang cerita atau **Ke rak**. Cerita berikutnya dimulai dari misi pertama yang belum selesai.
- Di **Bintang Kecil**, bantu bintang jatuh kembali ke ekor Kelinci Langit. Panduan, dialog, dan bacaan berupa teks.
- Di [Paus Kecil](docs/cerita-berikutnya.md), ikuti tiga riak hingga bertemu Ibu. Dialog, arahan huruf, ejaan, dan bacaan berupa teks.
- Satu bintang diberikan per rintangan. Salah ketik tidak mengurangi progres. Sejak kesalahan pertama, panduan menampilkan huruf yang ditekan dan huruf yang dicari. Jika benar, pemain melihat hurufnya dan arahan berikutnya. Lima koreksi dan sepuluh pujian diacak terpisah. Panduan menghindari pengulangan berturut-turut, termasuk saat anak mengetik cepat. Hanya **Petunjuk** yang menyorot tombol sampai ketikan berikutnya.
- Setelah “Berhasil! Ayo ikuti aku mengeja!”, panduan menampilkan kata per huruf, per suku kata, lalu dalam kalimat.
- **Jeda** membuka **Lanjut bermain**, **Ulangi misi** dan **Kembali ke rak**. Escape melanjutkan. Mengulang tidak menghapus atau menggandakan bintang.
- Huruf kapital dan kecil sama-sama diterima. Menahan tombol tidak mengisi huruf berikutnya. Tekan jeda atau putar ke posisi tegak untuk beristirahat.

## Uji keluarga tanpa internet

Jalankan `npm run build:keluarga`, lalu buka `uji-lokal/eja-kata.html` dengan peramban. HTML ini memuat semua tujuh cerita tanpa login, memakai nama lengkap di perkenalan dan nama pendek pada misi, jeda dan perayaan. Versi ini memakai font perangkat, navigasi hash dan penyimpanan dengan awalan `uji:`. Simpan berkas di lokasi yang sama dan gunakan profil peramban yang sama. Beberapa peramban membatasi penyimpanan untuk berkas lokal.

Profil di `src/simulasi/keluarga.ts` hanya aktif pada mode `keluarga`. Jangan publikasikan HTML uji yang berisi nama dan semua cerita. Build biasa dan simulasi tetap menggunakan aturan akses rak. Versi asli dengan dialog dan rekaman lama tersimpan pada commit `6690894c65c2d519ebb88adddeb5146d970ebd48`.

## Audio ElevenLabs berikutnya

Seluruh judul sedang dikembangkan tanpa audio, termasuk nada, efek dan musik. Pengaturan lama dipertahankan tetapi tidak mengaktifkan suara. `src/lib/audio.ts` belum memasok rekaman ke pemutar. Waktu baca mengikuti panjang teks.

Untuk produksi audio nanti, gunakan [naskah netral](tools/audio/naskah.json) dan rekaman ElevenLabs berizin. Periksa khusus sapaan lama pada `sapa`, `kue`, `balok`, `kucing`, `kincir`, `bendera`, `akhir`, `kenItu` (sekarang `tadiItu`), `hebatLanjut`, `angin`, `lipat`, `langit` dan `akhirLayang`. Perbarui indeks milidetik di `src/data/suara.ts` untuk rekaman baru, lalu pasang kedua URL di `src/lib/audio.ts`. Uji pelafalan, pengulangan suara, kegagalan jaringan dan penurunan volume musik. Nama tetap hanya untuk teks di perangkat.

## Pengembangan
```
npm install
npm run dev      # dev server
npm test         # vitest
npm run build    # produksi ke dist/
```
Mode TV (LG webOS) ditunda; kode memakai `rem`, fokus keyboard jelas, dan target klik besar agar mudah diadaptasi.
