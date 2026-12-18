# Cube 3D Text

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | **Bahasa Indonesia** | [Deutsch](README_DE.md)

[Cara berkontribusi tekstur?](../CONTRIBUTING.md)

Ini adalah alat online untuk membuat teks 3D bergaya **Minecraft**, dibangun dengan **React** + **Three.js**.
Alat ini menyediakan berbagai fitur untuk membantu membuat berbagai efek teks 3D dengan cepat.

**Demo online: [Cube 3D Text](https://3dtext.easecation.net/)**

![Cube 3D Text](../preview.png)

## Fitur

- **Dukungan berbagai font**: Termasuk font Tionghoa (bahasa apa pun), praktis untuk membuat judul atau logo yang dilokalkan (perhatikan lisensi font)
- **Penyesuaian teks yang fleksibel**: Kontrol posisi vertikal, ukuran, jarak, dan rotasi secara real-time
- **Efek garis tepi berbasis normal terbalik**: Menggunakan algoritma pengembangan dan pemodelan untuk menghasilkan efek garis tepi, yang juga dapat dirender dan digunakan di Minecraft
- **Pratinjau real-time & kontrol kamera**: Seret dan zoom adegan 3D dengan mouse untuk melihat hasilnya secara real-time
- **Tangkapan layar sekali klik**: Hasilkan gambar PNG dengan latar transparan atau latar lain cukup dengan satu klik
- **Beragam preset material**: Berbagai preset warna, gradien, dan tekstur yang dapat diganti dengan sekali klik
- **Dukungan pemetaan tekstur**: Tekstur khusus dapat diterapkan ke permukaan teks
- **Kustomisasi per sisi**: Atur warna solid, gradien, atau tekstur secara terpisah untuk setiap sisi teks agar lebih fleksibel

## Rencana pengembangan

- [x] Mendukung penambahan dan penghapusan baris teks secara fleksibel
- [x] Membuat dan menyimpan templat material secara lokal
- [x] Ekspor ke berkas model 3D standar
- [ ] Ekspor ke format mesh Minecraft Bedrock Edition
- [x] Mengaktifkan efek garis tepi depan (bayangan dalam)

## Struktur proyek

- **Cangkang statis native**: `index.html` polos ditambah modul ES native di `static/js`, tanpa langkah build
- **Rendering Three.js**: Menangani pemodelan 3D, material, pencahayaan, bayangan, dan logika kamera
- **MDUI**: Skrip global lokal untuk dialog, tombol, kolom input, dan snackbar
- **CSS/Gaya**: CSS polos di `static/css`
- **Scripts**:
  - `dev`: Menjalankan server HTTPS lokal (`node server.js`)
  - `build`: Menyalin proyek ke `deploy/tools/3dtext/` untuk deployment subdirektori
  - `lint`: Menjalankan ESLint untuk pemeriksaan gaya kode
  - `test` / `test:e2e`: Menjalankan pengujian unit dan Playwright

## Mulai cepat

### 1. Klon repositori dan pasang dependensi (menggunakan yarn)

```bash
git clone https://github.com/EaseCation/cube-3d-text.git
cd cube-3d-text
yarn
```

### 2. Jalankan server lokal

```bash
yarn dev
```

Perintah ini menjalankan server HTTPS di port 9668 (HTTP di 9667 dialihkan ke HTTPS).
Buka https://localhost:9668 di browser. Tidak ada server pengembangan Vite atau bundler.

### 3. Deploy

```bash
yarn build
```

Perintah ini menyalin seluruh proyek ke `deploy/tools/3dtext/`. Anda juga dapat mengunggah akar repositori langsung ke server statis; halaman berjalan apa adanya tanpa hasil build.

## Teknologi

- HTML / CSS / ES Modules native
- Three.js: rendering 3D, pemodelan, pencahayaan, kontrol kamera, dll.
- MDUI 2: komponen UI dan snackbar
- TypeScript hanya digunakan oleh berkas pengujian dan perkakas, bukan oleh aplikasi yang berjalan

Jika ada masalah saat penggunaan atau pengembangan, silakan buka Issue. Terima kasih atas dukungan Anda!

## Lisensi

MIT License
