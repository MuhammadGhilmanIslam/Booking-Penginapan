# 🌴 Nexura Luxury Villa - Booking System

![Next.js](https://img.shields.io/badge/Next.js-14.2.0-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18.3.0-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)

Selamat datang di repositori **Nexura Luxury Villa**, sebuah sistem reservasi dan booking villa mewah yang dibangun menggunakan teknologi modern seperti Next.js, React, Tailwind CSS, dan TypeScript. Proyek ini memberikan pengalaman pemesanan yang mulus baik bagi pelanggan maupun bagi pengelola melalui Admin Panel.

---

## ✨ Fitur Utama

- **🎨 UI/UX Modern & Responsif:** Desain website yang elegan dan premium menggunakan Tailwind CSS, memastikan tampilan sempurna di desktop maupun mobile.
- **📅 Sistem Booking (Reservasi):** Pengguna dapat melihat daftar properti/villa, melihat detail lengkap, dan melakukan booking.
- **👨‍💻 Admin Panel (Dashboard):** Sistem admin untuk mengelola properti, melihat data booking, dan mengatur operasi CRUD (Create, Read, Update, Delete) pada detail villa.
- **🗃️ Persistent Data Storage:** Menggunakan sistem penyimpanan data API yang cepat untuk memproses dan menyimpan data pemesanan properti.
- **⚡ Kinerja Tinggi & SEO Friendly:** Dibangun dengan Next.js App Router yang mendukung load halaman super cepat.

---

## 🚀 Panduan Instalasi (Getting Started)

Ikuti langkah-langkah di bawah ini untuk menjalankan proyek ini di mesin lokal kamu:

### 1. Persyaratan Sistem
Pastikan kamu memiliki instalasi berikut di komputermu:
- [Node.js](https://nodejs.org/) (Versi 18.x atau lebih baru disarankan)
- [Git](https://git-scm.com/)

### 2. Kloning Repositori
Clone proyek ini ke folder lokal komputermu:
```bash
git clone https://github.com/USERNAME_GITHUB/sistem-booking-nexura.git
cd sistem-booking-nexura
```
*(Catatan: Ganti URL di atas dengan link repositori GitHub aslimu nanti)*

### 3. Instalasi Dependensi (Dependencies)
Jalankan perintah berikut untuk mengunduh semua package yang diperlukan:
```bash
npm install
```

### 4. Menjalankan Server Pengembangan (Development Server)
Jalankan aplikasi di mode *development*:
```bash
npm run dev
```
Aplikasi akan mulai berjalan di [http://localhost:3000](http://localhost:3000). Buka browser-mu untuk melihat hasilnya!

---

## 🛠️ Folder Structure (Struktur Direktori Utama)

```text
Sistem-boking/
├── public/                 # Asset statis seperti gambar logo, dll
├── src/
│   ├── app/                # Next.js App Router (Halaman Utama, Admin, API)
│   │   ├── api/            # API routes backend aplikasi
│   │   └── ...
│   ├── components/         # Reusable React components (BookingModal, Navbar, Footer, dll)
│   └── middleware.ts       # Konfigurasi middleware aplikasi
├── package.json            # Daftar dependencies & konfigurasi project
└── tailwind.config.ts      # Konfigurasi utility class CSS
```

---

## 💡 Teknologi yang Digunakan

- **Frontend:** [Next.js 14](https://nextjs.org/), [React 18](https://reactjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Bahasa:** [TypeScript](https://www.typescriptlang.org/)

---

## 🤝 Kontribusi (Contributing)

Jika kamu ingin mengembangkan proyek ini lebih jauh bersama tim:
1. **Fork** repositori ini
2. Buat branch baru untuk fitur kamu (`git checkout -b fitur-baru`)
3. Lakukan **Commit** pada perubahanmu (`git commit -m 'Menambahkan fitur baru'`)
4. Lakukan **Push** ke branch tersebut (`git push origin fitur-baru`)
5. Buat sebuah **Pull Request**

---

## 📝 Lisensi
Proyek ini dibuat untuk keperluan pembelajaran/Project Kuliah.
