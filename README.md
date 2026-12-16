# Petualangan Kata

Game bicara untuk anak usia 3–8 tahun, seluruhnya berbahasa Indonesia. Ucapkan kata bersama Kiko (kancil) dan Bubu (burung hantu).

## Fitur
- Halaman: Beranda, Main, Orang Tua, Pengaturan, Privasi, Ketentuan
- **Pesta Lentera** di `/main` memiliki tiga wilayah, masing-masing berisi dua tahap dengan lima kata. Pemain bebas memilih tahap. Peta menandai tahap pertama yang belum tuntas.
- Satu jawaban berhasil memberi satu bintang dan satu langkah. Dua percobaan yang belum berhasil membuka tombol Lewati. Di akhir ronde, anak bisa berlatih lagi khusus untuk kata yang dilewati.
- Enam lentera dikumpulkan dari 30 kata berbeda. Peta memakai progres lama di `pk:progres` dan melanjutkan kata yang belum selesai. Main ulang tetap memberi bintang.
- Cerita, kata, dan kalimat contoh dapat didengarkan dengan sintesis suara `id-ID` jika tersedia. Nada permainan dibuat dengan Web Audio. Tombol suara di peta dan pengaturan mengendalikan keduanya.
- Pengaturan teks **huruf kecil / HURUF KAPITAL** (pencocokan suara tidak terpengaruh)
- 3 cara menjawab: mikrofon (Web Speech `id-ID`), tombol "Aku sudah bilang", pilih gambar
- Tanpa backend, tanpa analitik; PWA dasar; WCAG 2.2 AA; `prefers-reduced-motion`

## Pengembangan
```
npm install
npm run dev      # dev server
npm test         # vitest
npm run build    # produksi ke dist/
```
Mode TV (LG webOS) ditunda; kode memakai `rem`, fokus keyboard jelas, dan target klik besar agar mudah diadaptasi.
