# Petualangan Kata

Game mengetik dan membaca untuk anak usia 3–8 tahun bersama Kiko (kancil) dan Bubu (burung hantu).

## Daftar cerita

Buka `/gratis` di pratinjau Vercel untuk langsung memilih **Berburu Kue** atau **Layangan Merah** tanpa akun. Tautan membuka filter **Main gratis** di beranda. Ketuk sampul untuk memulai dengan panduan suara atau melanjutkan progres di peramban yang sama.

**Peta misi** menampilkan semua cerita yang bisa dimainkan dalam satu halaman. Setiap sampul disertai judul, tujuan cerita, progres dan tiga bagian berisi sembilan kata. Pilih kata untuk mengulang misi tertentu. **Lanjut** menuju misi pertama yang belum selesai. Kembali dari misi melalui tombol **Peta misi** atau menu jeda untuk menemukan lagi cerita yang sama. Tautan lama ke peta per judul tetap berlaku. Misalnya, `/main/layangan` membuka Peta misi, sedangkan `/main/layangan#ketik` langsung membuka misi pertama. **Kembali ke beranda** membuka seluruh daftar. **Cerita saya** menampilkan judul aktif milik akun di `/?filter=milik`. **Pembelian saya** memuat riwayat dan bukti. **Beri masukan** dan **Minta bantuan** memfokuskan kategori formulir.

Untuk regresi enam halaman, jalankan `npm run dev -- --mode simulasi --host 127.0.0.1 --port 4371 --strictPort`, lalu `python3 tools/simulasi/navigasi.py` dengan Python Playwright, Chrome dan WebKit. Uji memakai akun contoh, simulasi notifikasi 15 detik dan respons gagal pembuatan sapaan tiruan. Centang di halaman harga ikut dibawa saat kembali lewat tombol browser menggunakan `sessionStorage` tab tersebut. Jika penyimpanan dibatasi, gunakan tautan **Untuk orang tua** di halaman harga.

Daftar cerita di `/` mempertahankan ketujuh sampul berurutan. **Main gratis** menampilkan Berburu Kue dan Layangan Merah, keduanya berpanduan suara dan teks. **Cerita saya** menampilkan judul dengan hak aktif. Paus Kecil, Bintang Kecil, Kereta Cegukan, Konser Tetes Hujan, dan Surat untuk Naga memakai dialog teks dan ejaan huruf bersuara. Status terkunci mengantar orang tua ke penjelasan di `/orang-tua`.

### Area orang tua dan pengujian akses

Build biasa tetap untuk tamu sampai layanan WEB-BE tersedia. Jalankan `npm run dev -- --mode simulasi` atau `npm run build -- --mode simulasi` lalu `npm run preview -- --mode simulasi`. Sertakan mode simulasi saat menjalankan server agar akun contoh bisa dipakai. Jangan gunakan simulasi di produksi.

1. Buka **Untuk orang tua → Beri masukan** tanpa login. Kategori dan komentar wajib. Coba matikan jaringan sebelum mengirim, lalu sambungkan kembali dan pilih **Coba lagi**. Dalam simulasi server hanya menerima tanda uji. Komentar dan email tetap di browser.
2. Pilih **Sudah pernah beli? → Masuk dengan Google → Akun 3** untuk mencoba pembelian satuan. Di **Pembelian saya**, pilih **Main** pada Paus Kecil. Tombol akan berubah menjadi **Lanjut** setelah ada misi selesai. Akun 1 punya lima judul dan sapaan Ken. Sesi uji berlaku 30 menit.
3. Pilih **Ganti akun → Akun 2**. Buka **Pilih cerita baru** dan centang beberapa judul. Cek jumlah dan ringkasan, lalu hapus satu centang. Pilih **Lihat contoh dan harga** untuk masuk ke simulasi. Konfirmasi wali diulang jika pilihan atau akun berubah. Coba **Coba saat sesi habis** dan **Masa main habis** untuk memeriksa batas akses.

Setiap cerita dipilih satuan dan beberapa judul bisa dipilih bersama. Saat login, pertahankan setiap nomor cerita di tujuan kembali, misalnya `/orang-tua?cerita=3&cerita=4&bagian=pilih`. Cerita yang sudah bisa dimainkan tidak masuk hitungan pembelian. Simulasi menggunakan hak dari sesi dan memuat bukti pembayaran terpisah. Masa berlaku per judul masih perlu dikonfirmasi sebelum penjualan.

### Pilihan cerita dan kasir uji (BLSS-337)

Buka `/orang-tua/paket` atau **Pilih cerita baru → Lihat contoh dan harga**. Tamu bisa memutar **Tanpa nama** atau **Kenzra dan Ken** secara gratis. Kedua tombol hanya memutar contoh. Centang **Tambah kustom nama** di **Order Nama Kustom** untuk menambah pesanan. Harga di `src/lib/penawaran.ts` mengikuti revisi BLSS-337. Tiap judul Rp15.000. Kustom nama Rp50.000 untuk sekali membuat sapaan dengan satu nama lengkap dan satu panggilan. Dua judul dan audio berjumlah Rp80.000. Lima judul tanpa audio Rp75.000. Masa akses cerita 12 bulan masih asumsi uji. Saat ini belum ada kebijakan pengembalian dana.

1. Coba Akun 2, pilih dua judul dan audio, centang konfirmasi wali lalu pilih **Simulasikan pembayaran berhasil** di kasir. Audio juga bisa dibeli terpisah. Hak audio tidak membuka judul. Setelah pembayaran uji berhasil, pilih **Atur Nama Sapaan** di halaman status atau di **Orang Tua**. Di sana pemilik mengisi nama dan melihat status. Akun yang belum memiliki kustom nama diarahkan ke bagian order tanpa otomatis mencentang pembelian.
2. Isi dua nama fiktif, periksa ejaan dan centang konfirmasi. Simulasi menggunakan contoh Kenzra dan Ken. Kedua isian tetap di memori formulir. Server hanya menerima ID akun uji dan konfirmasi wali. Server simulasi menyimpan waktu mulai di cookie. Sesudah 60 detik status menjadi siap. Halaman memeriksa setiap 10 detik. Waktu 1–2 menit adalah perkiraan, belum diukur pada layanan asli.
3. Gunakan tombol suara di permainan atau peta tiap judul yang dibeli. Sapaan sama untuk semua judul yang aktif, termasuk judul yang dibeli kemudian. Suara panduan dapat dimatikan secara terpisah. Akun 1 memiliki hak audio dan lima cerita. Akun 3 punya Paus Kecil. Akun 4 hanya memiliki hak nama di layar. Nama lokal tetap terpisah dan dapat disunting tanpa mengubah audio.

4. Untuk langsung mencoba hasilnya, masuk dengan **Akun 5 · Sapaan siap** dan buka **Atur Nama Sapaan**. Periksa nama lengkap, panggilan dan rekaman. Pilih **Jangan gunakan nama**, muat ulang dan putar suara di Paus Kecil. Sapaan bawaan terdengar tanpa nama dan teks permainan juga netral. **Gunakan nama lagi** memulihkan sapaan tanpa biaya atau pembuatan ulang. Pratinjau di pengaturan orang tua tetap bisa diputar saat nama dinonaktifkan.
5. Pilih **Hapus nama kustom**. Batal dan Escape mempertahankan sapaan. Konfirmasi permanen menghapus hak sapaan dan mengembalikan orang tua ke pilihan cerita dengan total Rp0. Membuat sapaan baru memerlukan pembelian Rp50.000 lagi. Cerita yang dibeli dan pengaturan khusus teks lokal tetap terpisah.

### Status pesanan (BLSS-338)

Hanya mode simulasi memiliki kasir. POST `/api/uji?aksi=pesan` memeriksa sesi, wali, judul, durasi, audio dan total. Satu akun contoh hanya bisa memiliki satu pesanan yang menunggu. Pilihan identik sebelum membayar membuka kasir yang sama. Pilihan lain atau pembayaran yang sedang diproses mengarah ke status pesanan yang ada.

1. Di `/orang-tua/paket?cerita=3&cerita=4&audio=1`, pilih Akun 2, konfirmasi wali dan lanjut ke kasir. Pilih **Notifikasi terlambat**. Server simulasi mencatat waktu aktivasi 15 detik ke depan. Halaman mengecek setiap 5 detik selama menunggu dan terlihat. Matikan jaringan, pilih **Cek status**, lalu sambungkan lagi. Membuka `/orang-tua/pesanan/:id?status=berhasil` tidak mempercepat aktivasi.
2. Tutup tab lalu buka **Untuk orang tua → Status pesanan terakhir** di browser yang sama. Setelah berhasil, pilih **Main** atau **Lanjut** langsung dari pesanan, **Bukti pembayaran** untuk membuka transaksi yang sesuai, atau **Atur Nama Sapaan**. Masuk sebagai Akun 3 dan buka URL tadi. Rincian harus tersembunyi. Masuk kembali sebagai Akun 2 untuk melihatnya lagi.
3. Pilih judul lain. Di kasir, coba batal (gagal), kedaluwarsa atau dana dikembalikan. Buat pesanan uji baru untuk tiap skenario. Ketiganya tidak menambah hak. Simulasi pengembalian langsung menampilkan hasil akhir, tanpa pengajuan refund. **Minta bantuan** membuka formulir masukan. Pilih Masalah teknis dan jangan masukkan data anak.

GET `/api/uji?aksi=kasir&id=…` hanya tersedia sebelum diproses. POST ke kasir dengan `hasil` menyimulasikan satu hasil. GET `/api/uji?aksi=status&id=…` hanya membaca. Respons ganda setelah hasil tersimpan ditolak dengan 409. Cookie HttpOnly menyimpan hingga 12 pesanan uji terbaru per akun selama 30 menit sejak perubahan terakhir di satu browser. Halaman status hanya melayani pesanan terakhir. Tidak ada uang atau hak nyata. Cookie uji bukan bukti identitas atau catatan transaksi permanen. Konflik penulisan bersamaan, notifikasi asli, konsistensi lintas perangkat dan riwayat lengkap perlu layanan server.

### Pembelian saya dan pemulihan (BLSS-339)

Buka **Sudah pernah beli?** atau **Untuk orang tua → Pembelian saya**. Coba Akun 5 di dua browser untuk melihat dua cerita, kustom nama dan bukti contoh yang sama. Akun 4 hanya memiliki hak nama di layar. Coba juga **Masa main habis**. Akun 2 mulai kosong. Pesanan baru pada pratinjau biasa hanya tersimpan dalam browser tersebut. Memilih **Perbarui pembelian** memuat ulang sesi dan riwayat tanpa membuat pesanan.

Untuk regresi otomatis dengan pesanan baru lintas profil, jalankan `node tools/simulasi/dua-profil.mjs` dengan Node 26. Di terminal lain jalankan `python3 tools/simulasi/pemulihan.py` dengan Python Playwright dan Chrome. Gunakan server baru setiap kali. Server khusus localhost menyimpan data transaksi dan penanda sapaan di memori per akun. Tutup dengan Ctrl+C. Jangan deploy server ini.

Pengujian memakai dua konteks Chrome terpisah. Tamu menyelesaikan satu misi gratis lalu mengirim masukan. Akun 2 memesan Paus Kecil dan kustom nama, membayar di kasir uji, memulai pembuatan sapaan, membuka bukti dan memperoleh bintang. Profil kedua mencoba akun lain, berganti ke Akun 2, mencocokkan nomor pesanan, menunggu sapaan contoh siap, membuka Cerita saya, memutar layar dan memainkan sapaan. Bintang di profil kedua mulai dari nol. Uji ini tidak menghubungi Google, penyedia pembayaran atau layanan pembuatan suara.

### Kontrak usulan WEB-BE

Aktifkan adaptor dengan `VITE_API_ORANG_TUA=aktif` saat build setelah server tersedia di origin yang sama. Pertahankan fallback SPA ke `index.html` untuk rute halaman saja. Jangan arahkan `/api/*` ke HTML. Mode keluarga luring mengabaikan opsi ini. `tools/simulasi/api/uji.ts` hanya untuk pengujian, menggunakan cookie buatan tanpa bukti identitas.

| Permintaan | Perilaku yang dibutuhkan |
| --- | --- |
| `GET /api/auth/google?kembali=…` | Server memulai Google OAuth, memverifikasi callback dan mengaitkan identitas stabil Google dengan ID akun internal. Dengan `ganti=1`, minta pemilihan akun. Pertahankan akun lama bila batal. Validasi tujuan internal di server, simpan bersama state, lalu kembali ke `/orang-tua/pembelian`, `/orang-tua` atau `/orang-tua/paket` dengan parameter cerita, pulihkan atau bagian yang disetujui. Tambahkan `login=batal` atau `login=gagal` sesuai hasil. |
| `GET /api/sesi` | Tamu atau sesi berakhir mendapat 401. Untuk akun aktif kirim JSON seperti di bawah, tanpa cache. `berlakuHingga` dalam milidetik Unix. Kembalikan koleksi kosong untuk akun tanpa judul. |
| `GET /api/pembelian` | Gunakan sesi saja untuk menentukan pemilik. Balas 401 jika sesi habis dan 403 untuk akses ditolak. Wajib `Cache-Control: private, no-store`. Kirim semua transaksi milik akun termasuk pengembalian dana. Akun kosong mendapat array kosong. |
| `POST /api/keluar` | Hapus sesi dan cookie lalu balas 204. Sesi yang telah habis boleh membalas 401. |
| `POST /api/masukan` | Terima juga tamu. Simpan sekali per `Idempotency-Key` dan konfirmasi dengan 2xx serta `{"diterima":true}`. Kegagalan atau respons lain mempertahankan formulir selama halaman terbuka. |

```json
{
  "idAkun": "contoh-1",
  "email": "orangtua@example.test",
  "berlakuHingga": 1893456000000,
  "koleksi": { "3": "aktif", "4": "kedaluwarsa" },
  "hakNama": "aktif",
  "audio": "baru"
}
```

Gunakan cookie sesi HttpOnly, Secure, SameSite, proteksi CSRF dan validasi server. Jangan kirim token Google ke aplikasi lewat URL. Batasi laju pengiriman masukan dan hindari pencatatan isi atau email di log. Tetapkan kebijakan penyimpanan dan saluran tindak lanjut sebelum membuka layanan. JSON masukan berisi `kategori` (Audio, Kesulitan kata, Masalah teknis, Ide cerita), `komentar` (1–1000 karakter) dan opsional `cerita` (nomor), `misi` (kata milik cerita tersebut), `email` (orang tua, maksimal 254 karakter). Jangan sertakan akun, nama anak atau progres dalam muatan.

Untuk pembuatan suara, aktifkan `VITE_AUDIO_NAMA=aktif` bersama adaptor API hanya setelah layanan WEB-BE, izin pemrosesan, kebijakan retensi dan penghapusan tersedia. Simpan kunci HeyGen hanya di server. Kontrak yang diusulkan memakai status `audio` pada sesi. Hilangkan properti ini untuk akun tanpa hak. Nilai yang didukung ialah `baru`, `diproses`, `siap` dan `gagal`.

- POST `/api/audio-nama` setelah pembayaran dan konfirmasi wali, dengan `Idempotency-Key`, `idAkun`, `wali`, `namaLengkap` (1–80 karakter), dan `namaPanggilan` (1–16). Validasi sesi dan hak di server, cegah pekerjaan ganda per pembelian dan kembalikan 202 dengan `idAkun`. Balas 401, 403 atau 409 jika sesi atau hak tidak cocok. Server menyimpan kedua nama. Gunakan hanya panggilan dalam templat tetap HeyGen, misalnya “Halo, Raka! Yuk, dengarkan cerita hari ini.” Jangan mencatat nama ke log, URL atau analitik. Izinkan ulang setelah gagal tanpa menagih lagi.
- GET `/api/audio-nama/klip` untuk pratinjau orang tua dengan sesi pemilik dan respons privat tanpa cache bersama. Simpan hasil di server dan ubah status menjadi siap hanya setelah audio tersedia. Periksa hak setiap akses dan hapus akses yang dicabut. Jangan pakai timer klien sebagai bukti kesiapan.

- Saat audio siap, GET `/api/sesi` menyertakan `sapaan` dengan ID rekaman buram `id` dan boolean `digunakan`. Jangan sertakan nama anak. Jika penggunaan dijeda, pertahankan status siap dan kedua nama beserta rekamannya di basis data akun. Pilihan ini harus berlaku lintas perangkat. Gunakan ID baru untuk setiap pembuatan.
- GET `/api/audio-nama/pengaturan` khusus pemilik mengembalikan `idAkun`, `idSapaan`, `namaLengkap` dan `namaPanggilan` saat pengaturan dibuka. Respons privat dengan `Cache-Control: no-store`. Jangan kirimkan data tersebut ke analitik.
- POST ke rute pengaturan membawa `Idempotency-Key`, `idAkun`, `idSapaan`, `tindakan` dan boolean `konfirmasi`. Periksa sesi, pemilik, ID terkini dan status siap sebelum mutasi. Tindakan `jeda` dan `aktifkan` hanya mengubah `digunakan`. Untuk `hapus` wajibkan konfirmasi true, hapus nama dan rekaman, cabut hak audio tanpa mengubah hak cerita dan tanpa menagih. Kembalikan 204 setelah perubahan berhasil, 401/403/409 bila akses atau rekaman sudah berubah. Abaikan pengulangan permintaan yang sudah berhasil. Pembelian baru yang sah diperlukan sebelum pembuatan berikutnya.
- Pratinjau menggunakan `/api/uji?aksi=kelola` dengan pasangan contoh tetap dan penanda status dalam cookie uji. Penyimpanan serta penghapusan permanen di database menunggu implementasi dan verifikasi WEB-BE.

Contoh respons pembelian dengan waktu Unix milidetik. Tanggal ditampilkan dalam WIB. Harga dalam rupiah dan durasi berasal dari transaksi saat dibayar. Jangan hitung ulang dengan harga saat ini. Sertakan nomor pesanan unik tanpa data pribadi.

```json
{"idAkun":"contoh-1","transaksi":[{"id":"contoh-123","status":"berhasil","dibuat":1767225500000,"dibayar":1767225600000,"hingga":1798761600000,"cerita":[3],"audio":true,"total":65000}]}
```

Gunakan lima status pesanan yang sama. Kirim `dibayar` hanya untuk berhasil dan dikembalikan. Kirim `hingga` hanya untuk transaksi berhasil dengan cerita. Semua judul dalam satu transaksi memiliki batas yang sama. Pembayaran baru untuk judul yang sama menjadi acuan masa main berikutnya. Pisahkan berakhirnya akses cerita dari kedaluwarsa pesanan yang belum dibayar. Sesi menentukan hak terbaru untuk bermain dan mengatur nama, termasuk setelah refund atau penghapusan sapaan. Riwayat hanya memberi rincian dan bukti. Perbarui sesi, transaksi, dan hak secara konsisten di semua perangkat. Jangan sertakan nama anak, token, data kartu atau URL kasir dalam riwayat.

Hak nama di layar terpisah dari judul dan audio. Hanya hak aktif dengan ID akun yang valid mengizinkan pembacaan `pk:nama:<idAkun>`. Nama lokal sepanjang 1–16 karakter muncul di peta, panel jeda dan sapaan. Jangan masukkan nama ke URL, audio, analitik atau API. Pengaturan nama tersedia di area orang tua dan halaman pilihan cerita. Bintang memakai akhiran `:akun:<idAkun>` saat masuk. Progres lama tanpa identitas tetap di kunci tamu. Mode keluarga luring tetap memakai awalan `uji:`.

Untuk kasir penyedia sandbox, WEB-BE perlu menyediakan katalog berversi dan POST `/api/pesanan` dengan `Idempotency-Key`. Cocokkan akun penerima dengan sesi. Validasi konfirmasi wali, hitung ulang harga, durasi dan hak dari katalog, tolak perubahan dengan 409, sesi habis dengan 401. Simpan pesanan secara atomik sebelum membuka kasir, gunakan ulang pesanan tertunda saat permintaan diulang dan cegah pesanan tumpang tindih lintas perangkat. Kembalikan ID pesanan dan alamat kasir sandbox yang diizinkan. Integrasikan adaptor hanya setelah penyedia dan kontrak disepakati. Hak per judul dan hak nama baru berubah setelah server memverifikasi notifikasi dan nominal. Proses ulang notifikasi tidak boleh menggandakan hak.

Untuk status pembayaran, adaptor baca memakai `VITE_API_ORANG_TUA=aktif`. Kasir nyata tetap nonaktif. Kontrak yang diuji dengan respons tiruan meliputi hal berikut.

- Sertakan `pesananTerakhir` opsional di GET `/api/sesi`. Gunakan ID acak buram 1–80 karakter huruf ASCII, angka, garis bawah atau tanda hubung. Izinkan callback Google ke `/orang-tua/pesanan/:id` setelah memvalidasi seluruh path. Abaikan parameter hasil kasir.
- GET `/api/pesanan/:id` harus memeriksa sesi dan kepemilikan, tanpa efek samping. Balas 401 untuk sesi habis, 404 identik untuk ID asing atau hilang, 5xx saat belum dapat memastikan status. Gunakan `Cache-Control: private, no-store`. Contoh respons 200 berupa `{"id":"P_1","idAkun":"contoh-1","status":"menunggu","cerita":[3,4],"audio":true,"bulan":12,"total":80000}`. Kembalikan rincian saat pesan, total rupiah bulat, dan status `menunggu`, `berhasil`, `gagal`, `kedaluwarsa` atau `dikembalikan`. Jangan kirim identitas anak, data kartu atau token kasir.
- Verifikasi notifikasi penyedia di server meski tab sudah ditutup. Cocokkan keaslian, ID transaksi, nominal dan mata uang. Catat perubahan status dan hak secara atomik. Saring duplikat berdasarkan transaksi dan peristiwa, cegah perpanjangan ganda dan abaikan peristiwa lama yang bertentangan. Rekonsiliasi pesanan tertunda dengan penyedia. Perbarui hak sesuai hasil terverifikasi tanpa mencabut pembelian lain. Hanya sesi server menentukan isi rak dan hak sapaan. Uji ulang dengan sandbox penyedia, SSO dan basis data sebelum rilis.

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
- Di **Bintang Kecil**, bantu bintang jatuh kembali ke ekor Kelinci Langit. Dialog berupa teks dengan ejaan huruf bersuara.
- Di [Paus Kecil](docs/cerita-berikutnya.md), ikuti tiga riak hingga bertemu Ibu. Ejaan huruf bersuara, sementara dialog dan contoh kalimat ditampilkan sebagai teks.
- Satu bintang diberikan per rintangan. Salah ketik tidak mengurangi progres. Sejak kesalahan pertama, panduan menampilkan huruf yang ditekan dan huruf yang dicari. Jika benar, pemain melihat hurufnya dan arahan berikutnya. Lima koreksi dan sepuluh pujian diacak terpisah. Panduan menghindari pengulangan berturut-turut, termasuk saat anak mengetik cepat. Hanya **Petunjuk** yang menyorot tombol sampai ketikan berikutnya.
- Setelah “Berhasil! Ayo ikuti aku mengeja!”, panduan menampilkan kata per huruf, per suku kata, lalu dalam kalimat.
- **Jeda** membuka **Lanjut bermain**, **Ulangi misi** dan **Kembali ke beranda**. Escape melanjutkan. Mengulang tidak menghapus atau menggandakan bintang.
- Huruf kapital dan kecil sama-sama diterima. Menahan tombol tidak mengisi huruf berikutnya. Tekan jeda atau putar ke posisi tegak untuk beristirahat.

## Uji keluarga tanpa internet

Jalankan `npm run build:keluarga`, lalu buka `uji-lokal/eja-kata.html` dengan browser. HTML ini memuat semua tujuh cerita tanpa login, memakai nama lengkap di perkenalan dan nama pendek pada misi, jeda dan perayaan. Versi ini memakai font perangkat, navigasi hash dan penyimpanan dengan awalan `uji:`. Simpan berkas di lokasi yang sama dan gunakan profil browser yang sama. Beberapa browser membatasi penyimpanan untuk berkas lokal.

Profil di `src/simulasi/keluarga.ts` hanya aktif pada mode `keluarga`. Jangan publikasikan HTML uji yang berisi nama dan semua cerita. Build biasa dan simulasi tetap menggunakan aturan akses per judul. Versi asli dengan dialog dan rekaman lama tersimpan pada commit `6690894c65c2d519ebb88adddeb5146d970ebd48`.

## Pemutar sapaan dan HeyGen (BLSS-362)

Ketuk 👋 di peta atau di permainan. Dua judul gratis selalu memakai rekaman lokal. Untuk judul yang dibeli, pemutar meminta klip hanya jika layanan aktif dan sesi menunjukkan `audio: "siap"` serta `sapaan.digunakan: true`. Nama dari pengaturan teks tidak dipakai untuk audio. Keluar, membuka jeda, berganti misi atau kehilangan fokus menghentikan audio.

Kontrak usulan untuk WEB-BE mengikuti `POST /greeting`. Pisahkan pemutaran dari pembuatan di area orang tua. Kirim JSON `{"idAkun":"a1","idSapaan":"s1"}`. Cocokkan keduanya dengan sesi, izin dan rekaman aktif di server. Balas 200 dengan `{"status":"ready","idAkun":"a1","idSapaan":"s1","audio_url":"/klip/…"}`. Berikan URL singkat bertanda tangan dari penyimpanan privat, tanpa nama. Gunakan origin aplikasi atau atur `VITE_AUDIO_ORIGIN` ke satu origin HTTPS penyimpanan dengan CORS untuk aplikasi. Sajikan audio langsung dengan tipe `audio/*` dan `Cache-Control: private, no-store`. Jangan mencatat nama atau URL bertanda tangan. Putar ulang memeriksa ulang izin dan membaca rekaman yang sama. Jangan panggil HeyGen saat memutar. Cegah pembuatan ganda per akun, panggilan, suara dan versi templat di server.

Balasan `{"generic":true}`, status `pending` atau `failed`, ID tidak cocok, klip rusak atau waktu lebih dari 1,5 detik memakai sapaan umum untuk putaran itu. Hanya satu sapaan diputar. Di peta dan misi awal Paus Kecil, pemutar masuk ke cuplikan “Kabutnya…” pada detik 3,88, sesudah salam di rekaman. Memutar cuplikan saat pembuka misi pertama meringkas dialog awal langsung ke ajakan Kiko. Tanpa menekan tombol suara, semua dialog tetap tampil. Pada judul lain dan misi lanjutan, panduan mengikuti ketersediaan klip per adegan. Kegagalan kedua klip pun tidak mengunci permainan.

Uji simulasi memakai Akun 5 dan rekaman contoh lama, tanpa HeyGen. Untuk menguji adaptor asli dengan respons tiruan, jalankan `VITE_API_ORANG_TUA=aktif VITE_AUDIO_NAMA=aktif npm run dev -- --host 127.0.0.1 --port 4298 --strictPort`, lalu `python3 tools/simulasi/sapaan.py` dengan Python Playwright, Chrome dan ffmpeg. Uji ini memakai dua potongan rekaman berbeda untuk dua akun dan mempercepat putar. Server nyata, deduplikasi pekerjaan, suara Indonesia aktif dan kecocokan pelafalan masih harus diverifikasi bersama WEB-BE.

## Rekaman yang tersedia

Berburu Kue, Layangan Merah dan sebagian Surat untuk Naga menggunakan [naskah netral](tools/audio/naskah.json). Pemandu memuat MP3 lokal per kebutuhan. Sakelar 🔊 mengatur semua suara permainan. Di Pengaturan, matikan **Bacakan panduan** untuk tetap mendengar efek dan musik. Dalam Konser Tetes Hujan, ketikan benar membunyikan mangkuk. Koreksi dan ejaan menunggu setidaknya 50 ms sesudah akhir denting, peluit atau panggilan paus yang dijadwalkan di konteks audio yang sama.

- `panduan.mp3` berisi 105 klip dari HeyGen Putri, termasuk alfabet dan respons ketikan bersama. `layangan.mp3` berisi 46 klip dari ElevenLabs Dayyana termasuk penutup kedua cerita. Untuk pelafalan `rong`, `up` dan `ca` dipakai potongan Dayyana dari versi lama. Posisi dalam `src/data/suara.ts` dihitung dalam milidetik pada hasil akhir.
- `naga.mp3` berisi sepuluh dialog dan seruan “Kejutan!” dari WAV asli HeyGen Computer di BLSS-362. Nama contoh dan kalimat narator di luar dialog dipotong sebelum perlambatan satu kali. Saat uji dengar, periksa batas awal “Ada amplop…” dan “Ketuklah…”, serta akhir “teropong” dan “kepada Naga”.
- Instruksi dan suku kata TIUP, NAIK dan JEMBATAN memakai rekaman bersama. Kalimat contoh tetap mengikuti cerita. Selama suku kata belum lengkap untuk satu kata, seluruh suku katanya hanya ditampilkan sebagai teks.
- Sapaan netral diambil dari panduan baru. Contoh sapaan Paus dan contoh nama lokal berasal dari aset sebelum revisi. Tempo suara 0,85× diterapkan sekali saat pembuatan atau dengan FFmpeg `atempo=0.85` pada aset lama. Putar hasil pada 1,0×. Klip nama dari server harus sudah memiliki tempo akhir.
- [Antrean rekaman](tools/audio/antrean.json) memuat dialog, instruksi, reaksi, contoh, perayaan dan suku kata untuk cerita 3–7. Setiap teks masuk sekali, termasuk “Ketik panggil!” untuk Paus Kecil dan Bintang Kecil. Sebelum merekam “Kabutnya…”, cek pelafalan nama Paus Kecil pada cuplikan yang ada. Untuk rekaman baru gunakan HeyGen Computer di ChatGPT seperti BLSS-362, tanpa memanggil API HeyGen langsung. Gunakan bahasa Indonesia, suara proyek, seed 7, penanda waktu dan kecepatan 0,85×. ElevenLabs hanya sebagai cadangan jika HeyGen gagal. Periksa kembali pelafalan, batas klip, sinkronisasi dan keseimbangan suara sebelum rilis.
- Jalankan `python3 tools/audio/periksa.py` dengan FFmpeg untuk memeriksa ketiga MP3 terhadap indeks dan naskah. Pemeriksaan ini mendeteksi potongan kosong dan berkas terpotong. Untuk `sapaan.mp3`, laju asli 44,1 kHz dipertahankan. Pemutar memakai detik sehingga titik masuk 3,88 detik tetap berada di sela hening saat audio didekode pada 24, 44,1 maupun 48 kHz.
- Setelah kedua build, jalankan `npm run preview -- --host 127.0.0.1 --port 4327` dan `python3 tools/audio/uji.py http://127.0.0.1:4327` dari terminal terpisah. Uji Chrome dan WebKit dengan Playwright mencakup rute, rotasi, kontrol, kegagalan HTTP, waktu pemutaran efek terhadap ejaan, dialog Naga di sembilan misi dan seruan saat kejutan. Pengujian ini tidak menilai kualitas pelafalan.
- Untuk QA dengar, cocokkan alfabet A–Z, CA, RONG, UP, TER–BANG–KAN, kalimat terakhir dan penutup kedua cerita dengan naskah. Uji tempo, suku kata dan keseimbangan suara bersama musik dalam permainan, termasuk setelah jeda dan rotasi.

## Pengembangan
```
npm install
npm run dev      # dev server
npm test         # vitest
npm run build    # produksi ke dist/
```
Mode TV (LG webOS) ditunda; kode memakai `rem`, fokus keyboard jelas, dan target klik besar agar mudah diadaptasi.
