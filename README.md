# ChronosMatrix

Aplikasi web dirancang untuk mengelola aktivitas server, jadwal, proyek, tautan tersimpan, dan preferensi tampilan langsung di browser.

## Fitur Utama
- **Layar Pembuka & Autentikasi (UI Demo)**: Animasi intro awal, tab *Log In* & *Register*, fitur tampilkan/sembunyikan password, serta tombol login sosial dan lupa password.
- **Dasbor Utama (Beranda)**:
  - Ringkasan progres dan status layanan (*Server Storage*, *VPS 1*, dan *Google Drive*).
  - Panel **Aktivitas Terbaru** dengan fitur pencarian serta filter status.
  - Panel **Catatan Hambatan** dengan fitur pencarian dan pengurutan progres.
  - Panel **Jadwal & Linimasa** interaktif dengan navigasi bulan, pemilihan tanggal, serta modal detail.
- **Bookmarks URL (`localStorage`)**: Tambah, edit, hapus, dan buka tautan favorit yang tersimpan otomatis di `localStorage` browser.
- **Jadwal & Proyek**: Tampilan contoh agenda kegiatan harian dan daftar proyek beserta persentase progresnya.
- **Pengaturan & Personalisasi (`localStorage`)**:
  - Mode terang dan gelap (*Light / Dark Mode*).
  - Pilihan gambar latar belakang (`tema1.jpg` – `tema6.jpg` di folder `./assets/`).
  - Pengalihan bahasa antarmuka (**Bahasa Indonesia** dan **English**).

## Struktur Proyek
├── index.html
├── style.css
├── script.js
└── assets/
    ├── tema1.jpg
    ├── tema2.jpg
    ├── tema3.jpeg
    ├── tema4.avif
    ├── tema5.jpg
    └── tema6.jpg

## Cara Menjalankan
1. Unduh atau *clone* repositori ini.
2. Pastikan folder `assets/` berada di direktori yang sama dengan `index.html` jika ingin menampilkan gambar latar tema.
3. Buka `index.html` langsung di browser atau jalankan menggunakan *local server*.
