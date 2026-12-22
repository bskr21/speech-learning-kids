# Petualangan Kata

Game mengetik dan membaca untuk anak usia 3–8 tahun bersama Kiko (kancil) dan Bubu (burung hantu).

## Pilih cerita

Daftar cerita di `/` mempertahankan ketujuh sampul berurutan. **Main gratis** menampilkan Berburu Kue dan Layangan Merah, keduanya berpanduan teks. **Cerita saya** menampilkan judul dengan hak aktif. Paus Kecil, Bintang Kecil, Kereta Cegukan, Konser Tetes Hujan, dan Surat untuk Naga berpanduan teks. Status terkunci mengantar orang tua ke penjelasan di `/orang-tua`.

### Area orang tua dan pengujian akses

Build biasa tetap untuk tamu sampai layanan WEB-BE tersedia. Jalankan `npm run dev -- --mode simulasi` atau `npm run build -- --mode simulasi` lalu `npm run preview -- --mode simulasi`. Sertakan mode simulasi saat menjalankan server agar akun contoh bisa dipakai. Jangan gunakan simulasi di produksi.

1. Buka **Untuk orang tua → Beri masukan** tanpa login. Kategori dan komentar wajib. Coba matikan jaringan sebelum mengirim, lalu sambungkan kembali dan pilih **Coba lagi**. Dalam simulasi server hanya menerima tanda uji. Komentar dan email tetap di browser.
2. Pilih **Sudah pernah beli? → Masuk dengan Google → Akun 3** untuk mencoba pembelian satuan. Di **Cerita yang dibeli**, pilih **Main** pada Paus Kecil. Tombol akan berubah menjadi **Lanjut** setelah ada misi selesai. Akun 1 punya lima judul dan sapaan Awan. Sesi uji berlaku 30 menit.
3. Pilih **Ganti akun → Akun 2**. Buka **Pilih cerita baru** dan centang beberapa judul. Cek jumlah dan ringkasan, lalu hapus satu centang. Konfirmasi wali diulang jika pilihan atau akun berubah. Pembayaran belum tersedia. Coba **Coba saat sesi habis** dan **Masa main habis** untuk memeriksa batas akses.

Setiap cerita dipilih satuan dan beberapa judul bisa dipilih bersama. Saat login, pertahankan setiap nomor cerita di tujuan kembali, misalnya `/orang-tua?cerita=3&cerita=4&bagian=pilih`. Cerita yang sudah bisa dimainkan tidak masuk hitungan pembelian. Simulasi menggunakan status per cerita dari sesi untuk menampilkan daftar pembelian. Untuk riwayat lengkap, termasuk bukti pembayaran, gunakan data transaksi server pada BLSS-339. Harga dan masa berlaku per judul masih perlu ditentukan sebelum penjualan.

### Kontrak usulan WEB-BE

Aktifkan adaptor dengan `VITE_API_ORANG_TUA=aktif` saat build setelah server tersedia di origin yang sama. Pertahankan fallback SPA ke `index.html` untuk rute halaman saja. Jangan arahkan `/api/*` ke HTML. Mode keluarga luring mengabaikan opsi ini. `tools/simulasi/api/uji.ts` hanya untuk pengujian, menggunakan cookie buatan tanpa bukti identitas.

| Permintaan | Perilaku yang dibutuhkan |
| --- | --- |
| `GET /api/auth/google?kembali=…` | Server memulai Google OAuth, memverifikasi callback dan mengaitkan identitas stabil Google dengan ID akun internal. Dengan `ganti=1`, minta pemilihan akun. Pertahankan akun lama bila batal. Validasi tujuan internal di server, simpan bersama state, lalu kembali ke `/orang-tua` dengan parameter cerita, pulihkan atau bagian yang disetujui. Tambahkan `login=batal` atau `login=gagal` sesuai hasil. |
| `GET /api/sesi` | Tamu atau sesi berakhir mendapat 401. Untuk akun aktif kirim JSON seperti di bawah, tanpa cache. `berlakuHingga` dalam milidetik Unix. Kembalikan koleksi kosong untuk akun tanpa judul. |
| `POST /api/keluar` | Hapus sesi dan cookie lalu balas 204. Sesi yang telah habis boleh membalas 401. |
| `POST /api/masukan` | Terima juga tamu. Simpan sekali per `Idempotency-Key` dan konfirmasi dengan 2xx serta `{"diterima":true}`. Kegagalan atau respons lain mempertahankan formulir selama halaman terbuka. |

```json
{
  "idAkun": "contoh-1",
  "email": "orangtua@example.test",
  "berlakuHingga": 1893456000000,
  "koleksi": { "3": "aktif", "4": "kedaluwarsa" },
  "hakNama": "aktif"
}
```

Gunakan cookie sesi HttpOnly, Secure, SameSite, proteksi CSRF dan validasi server. Jangan kirim token Google ke aplikasi lewat URL. Batasi laju pengiriman masukan dan hindari pencatatan isi atau email di log. Tetapkan kebijakan penyimpanan dan saluran tindak lanjut sebelum membuka layanan. JSON masukan berisi `kategori` (Audio, Kesulitan kata, Masalah teknis, Ide cerita), `komentar` (1–1000 karakter) dan opsional `cerita` (nomor), `misi` (kata milik cerita tersebut), `email` (orang tua, maksimal 254 karakter). Jangan sertakan akun, nama anak atau progres dalam muatan.

Hak nama terpisah dari judul. Hanya hak aktif dengan ID akun yang valid mengizinkan pembacaan `pk:nama:<idAkun>`. Nama lokal sepanjang 1–16 karakter muncul di peta, panel jeda dan sapaan. Jangan masukkan nama ke URL, audio, analitik atau API. Penyuntingan nama, penawaran dan konfirmasi ulang sebelum membuat pesanan menyusul di BLSS-337. Riwayat lengkap menyusul di BLSS-339. Bintang masih lokal dan belum dipisahkan per akun.

Server perlu memeriksa sesi dan hak setiap kali konten premium diminta. Pemeriksaan klien hanya mengatur navigasi. Perbarui hak setelah pembayaran, refund, atau masa aktif berakhir.

Aset yang perlu dipindahkan ke penyimpanan privat sebelum penjualan mencakup naskah, jawaban, animasi, SVG adegan dan logika efek suara untuk judul 3–7. Semuanya masih dapat diambil lewat JavaScript publik di `/assets/index-*.js`, termasuk data dari `src/data/{paus,bintang,kereta,konser,naga}.ts` dan komponen `Teluk`, `Laut`, `Malam`, `Rasi`, `Kereta`, `Konser` dan `Naga`. Pisahkan sampul publik dari isi, lalu minta konten per judul melalui sesi tervalidasi atau URL berumur pendek setelah server mengecek hak.

### Bermain

- Klik sampul cerita untuk mulai, melanjutkan misi pertama yang belum selesai, atau mengulang dari awal setelah sembilan misi tuntas. Peta misi setiap cerita yang dapat dimainkan memungkinkan anak memilih rintangan tertentu. Tautan `/main#ketik` tetap memulai perkenalan.
- Beranda dan peta bisa dibuka dalam kedua orientasi. Bermainlah dalam posisi mendatar. Saat layar tegak, permainan berhenti sementara. Putar kembali untuk melanjutkan dari huruf yang sama.
- Progres disimpan di `pk:progres` untuk Berburu Kue, `pk:progres:layangan` untuk Layangan Merah, `pk:progres:paus` untuk Paus Kecil, dan `pk:progres:bintang` untuk Bintang Kecil, serta kunci berakhiran `kereta`, `konser`, dan `naga` pada browser ini. Satu misi yang sudah selesai bernilai satu bintang. Kata latihan lama tetap tersimpan dan tidak memengaruhi hitungan. Huruf dalam misi yang belum selesai tidak tersimpan setelah memuat ulang.
- Setiap adegan menampilkan dialog sebelum kata dan keyboard muncul otomatis. **Lanjut** mempercepat dialog. Gunakan keyboard fisik atau keyboard di layar.
- Dalam Berburu Kue, setelah perkenalan, kamera menyusuri lintasan sampai ke kue di bendera merah lalu kembali ke Kiko dan Bubu. Jika pengurangan gerak aktif, tujuan ditampilkan tanpa pergeseran kamera.
- Ketik **DORONG** sekali agar batu menggelinding, **LOMPAT** untuk melewati balok, lalu **JEMBATAN** untuk memasang delapan papan. Setelah melewati kucing tidur, hidupkan kincir dan buka kunci lift. Naik ke puncak, lari ke bendera lalu menari di pesta kue stroberi.
- Di [Layangan Merah](docs/cerita-berikutnya.md), ikuti benang sampai ke pohon jambu, pindahkan ulat, dan terbangkan lagi layangan. Ketik sembilan kata dari **CARI** sampai **TERBANGKAN**. Di perayaan, pilih judul berikutnya yang boleh dimainkan, **Main lagi** untuk mengulang cerita atau **Beranda**. Cerita berikutnya dimulai dari misi pertama yang belum selesai.
- Di **Bintang Kecil**, bantu bintang jatuh kembali ke ekor Kelinci Langit. Panduan, dialog, dan bacaan berupa teks.
- Di [Paus Kecil](docs/cerita-berikutnya.md), ikuti tiga riak hingga bertemu Ibu. Dialog, arahan huruf, ejaan, dan bacaan berupa teks.
- Satu bintang diberikan per rintangan. Salah ketik tidak mengurangi progres. Sejak kesalahan pertama, panduan menampilkan huruf yang ditekan dan huruf yang dicari. Jika benar, pemain melihat hurufnya dan arahan berikutnya. Lima koreksi dan sepuluh pujian diacak terpisah. Panduan menghindari pengulangan berturut-turut, termasuk saat anak mengetik cepat. Hanya **Petunjuk** yang menyorot tombol sampai ketikan berikutnya.
- Setelah “Berhasil! Ayo ikuti aku mengeja!”, panduan menampilkan kata per huruf, per suku kata, lalu dalam kalimat.
- **Jeda** membuka **Lanjut bermain**, **Ulangi misi** dan **Kembali ke beranda**. Escape melanjutkan. Mengulang tidak menghapus atau menggandakan bintang.
- Huruf kapital dan kecil sama-sama diterima. Menahan tombol tidak mengisi huruf berikutnya. Tekan jeda atau putar ke posisi tegak untuk beristirahat.

## Uji keluarga tanpa internet

Jalankan `npm run build:keluarga`, lalu buka `uji-lokal/eja-kata.html` dengan browser. HTML ini memuat semua tujuh cerita tanpa login, memakai nama lengkap di perkenalan dan nama pendek pada misi, jeda dan perayaan. Versi ini memakai font perangkat, navigasi hash dan penyimpanan dengan awalan `uji:`. Simpan berkas di lokasi yang sama dan gunakan profil browser yang sama. Beberapa browser membatasi penyimpanan untuk berkas lokal.

Profil di `src/simulasi/keluarga.ts` hanya aktif pada mode `keluarga`. Jangan publikasikan HTML uji yang berisi nama dan semua cerita. Build biasa dan simulasi tetap menggunakan aturan akses per judul. Versi asli dengan dialog dan rekaman lama tersimpan pada commit `6690894c65c2d519ebb88adddeb5146d970ebd48`.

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
