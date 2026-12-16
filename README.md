# Petualangan Kata

Game bicara untuk anak usia 3–8 tahun, seluruhnya berbahasa Indonesia. Ucapkan kata bersama Kiko (kancil) dan Bubu (burung hantu).

## Fitur
- Halaman: Beranda, Main, Orang Tua, Pengaturan, Privasi, Ketentuan
- 3 level, 30 kata (`src/data/kata.ts`), progres & bintang di `localStorage`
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
