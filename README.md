<div align="center">

# ☕ Kopi Kenangan — Full-Stack Coffee Shop SPA & POS Kasir

**Aplikasi Web Pemesanan Kopi Berbasis Single-Page Application (SPA) dengan Integrasi REST API Node.js, Database MySQL, Sistem Sesi Pelanggan, dan Dashboard Kasir Real-Time.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)

</div>

---

## 📖 Deskripsi Proyek

**Kopi Kenangan** adalah aplikasi web *full-stack* yang dirancang untuk mendigitalisasi proses pemesanan kedai kopi di Dago, Bandung. Proyek ini dibangun dari nol menggunakan **Vanilla JavaScript (Hash-based SPA Router)** di sisi *frontend* tanpa *framework* berat, serta **Express.js + MySQL** di sisi *backend*.

Aplikasi ini mengusung arsitektur **Hybrid Resilient Mode**:
* **Online Full-Stack Mode:** Ketika server Node.js aktif, seluruh katalog menu, data profil pelanggan, riwayat pesanan, dan status pengerjaan barista tersinkronisasi secara *real-time* dengan database **MySQL**.
* **Offline Fallback Mode:** Jika dijalankan secara statis tanpa server (misalnya di GitHub Pages atau Live Server), aplikasi otomatis beralih menggunakan `menu.json` dan `localStorage` browser sehingga seluruh alur pemesanan tetap berfungsi tanpa gangguan.

---

## ✨ Fitur Utama

### 1. Aplikasi Pelanggan (Customer SPA)
* **Navigasi 5 Rute SPA Tanpa Reload:** Perpindahan instan antar halaman (`#/home`, `#/menu`, `#/orders`, `#/favorites`, `#/profile`) dengan transisi halus dan dukungan *mobile bottom navigation bar*.
* **Hero Carousel & Animasi Interaktif:** *Banner* promo geser otomatis, efek ketik dinamis (*Typed.js*), serta sapaan personal berdasarkan waktu lokal (*Selamat pagi/siang/sore/malam*) dan nama akun aktif.
* **Eksplorasi, Filter & Pencarian Menu:**
  * Filter instan berdasarkan 5 kategori utama: **Hot Coffee**, **Iced Coffee**, **Frappuccino**, **Tea**, dan **Desserts**.
  * Pencarian menu secara *real-time* dari navbar maupun halaman menu.
  * Pengurutan katalog berdasarkan **Terpopuler**, **Rating Tertinggi**, **Harga Termurah**, dan **Harga Termahal**.
* **Keranjang Belanja & Promo Otomatis:**
  * *Slide-over Cart Drawer* dengan kalkulasi subtotal, diskon, dan total secara otomatis.
  * Sistem kode voucher interaktif (`PROMO2025` memberikan potongan **20%**).
  * Pengisian otomatis data nama, email, dan catatan default pelanggan saat *checkout*.
  * Penerusan rincian pesanan lengkap beserta kode transaksi ke **WhatsApp** kedai secara otomatis.
* **Sistem Sesi Akun & Avatar Dinamis:**
  * Pembuatan profil pelanggan yang tersimpan ke database MySQL dan browser.
  * Ikon profil di *navbar* atas dan *bottom bar* mobile otomatis berubah menampilkan **inisial nama pelanggan**.
  * Fitur **Keluar Akun** yang dilindungi *Custom Confirm Modal* bertema kopi untuk membersihkan sesi perangkat.
* **Riwayat Pesanan & Menu Favorit:**
  * Menyimpan daftar menu favorit (♥) dan riwayat transaksi pelanggan lengkap dengan status pengerjaan terkini serta tombol **Pesan Lagi** (*1-click reorder*).
* **Widget Cuaca Bandung Real-Time:** Mengambil suhu terkini Kota Bandung secara langsung menggunakan **Open-Meteo API**.

### 2. Portal Kasir / Admin (`#/admin`)
* **Autentikasi PIN Kasir:** Akses halaman operasional dilindungi verifikasi PIN kasir (`ADMIN_PIN`).
* **Ringkasan Statistik Harian:** Menampilkan total pesanan masuk, akumulasi omzet bersih (mengecualikan pesanan dibatalkan), dan jumlah varian menu aktif.
* **Manajemen Antrian Pesanan Real-Time:** Barista dapat memantau detail pesanan, catatan khusus pelanggan, serta memperbarui status pesanan (`Menunggu Konfirmasi` → `Sedang Dibuat` → `Siap Diambil` → `Selesai` / `Dibatalkan`).
* **Manajemen Katalog Menu (CRUD):** Menambah varian menu baru (lengkap dengan kategori, harga, path gambar, deskripsi, dan label *Popular / Best Selling*) atau menghapus menu langsung dari database MySQL.

---

## 🏗️ Arsitektur & Alur Sistem

```text
┌───────────────────────────────┐        REST API (JSON)        ┌───────────────────────────────┐
│      FRONTEND (SPA Client)    │ ◄───────────────────────────► │     BACKEND (Node/Express)    │
│  HTML5 + CSS3 + Vanilla JS    │   GET/POST/PUT/PATCH/DELETE   │        localhost:3000         │
│  • Hash Router (#/home, dll)  │                               │  • CORS & JSON Middleware     │
│  • LocalStorage Fallback      │                               │  • Transaction Order Handler  │
└───────────────────────────────┘                               └───────────────┬───────────────┘
                │                                                               │
                ▼                                                               ▼
┌───────────────────────────────┐                               ┌───────────────────────────────┐
│         EXTERNAL APIs         │                               │       DATABASE (MySQL)        │
│  • Open-Meteo (Cuaca Bandung) │                               │  • customers                  │
│  • WhatsApp Click-to-Chat     │                               │  • menu_items                 │
└───────────────────────────────┘                               │  • orders & order_items       │
                                                                └───────────────────────────────┘
```

---

## 📁 Struktur Direktori Lengkap

```text
Kopi-Senja/
├── index.html                      # Kerangka utama SPA, Navbar, Bottom Nav, Cart Drawer & Modal Konfirmasi
├── menu.json                       # Data katalog menu lokal (12 varian) untuk mode fallback offline
├── .gitignore                      # Daftar pengecualian file/folder (node_modules, .env) dari Git
├── README.md                       # Dokumentasi lengkap arsitektur, instalasi, & API proyek
│
├── css/
│   └── style.css                   # Styling utama tema kopi-krem, animasi, modal, & responsivitas mobile
│
├── js/
│   └── script.js                   # State management, Hash Router SPA (6 rute), API client, & logika Kasir
│
├── img/
│   ├── header-bg.jpg               # Gambar latar belakang utama (Hero Section)
│   ├── Tentang-Kami.jpg            # Foto ilustrasi kedai pada bagian Tentang Kami
│   └── menu/                       # Aset foto produk katalog menu (12 item)
│       ├── americano.jpg           # Foto produk Americano
│       ├── cappucino.jpg           # Foto produk Cappuccino
│       ├── caramel-macchiato.png   # Foto produk Caramel Macchiato
│       ├── croissant.png           # Foto produk Butter Croissant
│       ├── es-kopi-susu.png        # Foto produk Es Kopi Susu
│       ├── espresso.jpg            # Foto produk Espresso
│       ├── hazelnut-latte.png      # Foto produk Hazelnut Latte
│       ├── iced-latte.png          # Foto produk Iced Latte
│       ├── lemon-tea.png           # Foto produk Lemon Tea
│       ├── matcha.jpg              # Foto produk Matcha
│       ├── mocha-frappuccino.png   # Foto produk Mocha Frappuccino
│       └── tiramisu.png            # Foto produk Tiramisu
│
└── server/                         # Backend REST API (Node.js + Express + MySQL)
    ├── package.json                # Metadata proyek & daftar dependensi backend (express, mysql2, cors, dotenv)
    ├── package-lock.json           # Lockfile versi dependensi npm
    ├── schema.sql                  # Skema DDL 4 tabel MySQL & seed data 12 menu awal
    ├── server.js                   # Entry point server Express & endpoint REST API (/api/menu, /orders, /profile, /admin)
    └── .env                        # Konfigurasi environment lokal (PORT, DB_HOST, DB_USER, DB_NAME, ADMIN_PIN)
```

---

## 🗄️ Skema Database (MySQL)

Database `kopi_kenangan` terdiri dari **4 tabel relasional** yang didefinisikan di `server/schema.sql`:

1. **`customers`** — Menyimpan profil pelanggan (`id`, `name`, `email` [UNIQUE], `default_note`, `created_at`, `updated_at`).
2. **`menu_items`** — Menyimpan katalog produk (`id` [PK], `name`, `category`, `price`, `rating`, `popular`, `best_selling`, `image`, `description`).
3. **`orders`** — Menyimpan header transaksi pesanan (`id` [PK, misal `KK-903708`], `customer_name`, `customer_email`, `note`, `subtotal`, `discount`, `total`, `status`, `created_at`).
4. **`order_items`** — Menyimpan detail item per transaksi dengan relasi *Foreign Key* `ON DELETE CASCADE` ke tabel `orders` (`id`, `order_id`, `menu_id`, `menu_name`, `price`, `qty`).

---

## 🛠️ Teknologi & Dependensi

| Layer | Teknologi | Keterangan |
| :--- | :--- | :--- |
| **Frontend Core** | HTML5, CSS3, Vanilla JS (ES6+) | Tanpa *framework*, ringan, dan *zero build-step* |
| **UI & Styling** | Google Fonts (*Playfair Display* & *Poppins*), Feather Icons, Typed.js | Palet warna *espresso*, *latte*, *cream*, dan *sand* |
| **Backend Runtime** | Node.js & Express.js (`^4.19.2`) | Arsitektur RESTful API modular |
| **Database Driver** | `mysql2/promise` (`^3.11.0`) | Mendukung *connection pooling* dan transaksi ACID (`beginTransaction`) |
| **Utilities** | `cors` (`^2.8.5`), `dotenv` (`^16.4.5`) | Konfigurasi environment dan izin akses lintas-origin |

---

## 🚀 Panduan Instalasi & Menjalankan Proyek

### Prasyarat
* **Node.js** versi 18 atau lebih baru
* **MySQL Server** (XAMPP, Laragon, Docker, atau MySQL Standalone)
* **VS Code** dengan ekstensi **Live Server** (atau web server statis lainnya)

### Langkah 1: Clone Repositori
```bash
git clone https://github.com/faizmmly/Kopi-Senja.git
cd Kopi-Senja
```

### Langkah 2: Setup Database MySQL
1. Buka client MySQL pilihanmu (**DBeaver**, **phpMyAdmin**, atau terminal MySQL).
2. Jalankan seluruh isi script **`server/schema.sql`** untuk membuat database `kopi_kenangan`, seluruh tabel relasional, serta mengisi 12 data menu awal.

### Langkah 3: Konfigurasi & Jalankan Backend Node.js
1. Masuk ke folder `server` dan instal dependensi:
   ```bash
   cd server
   npm install
   ```
2. Buat file `.env` di dalam folder `server/` dan sesuaikan dengan konfigurasi MySQL lokalmu:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=kopi_kenangan
   ADMIN_PIN=1234
   ```
3. Jalankan server API:
   ```bash
   npm start
   ```
   Jika berhasil, terminal akan menampilkan:
   `Server Kopi Kenangan berjalan di http://localhost:3000`

### Langkah 4: Jalankan Frontend
1. Kembali ke root folder proyek, klik kanan pada **`index.html`**, lalu pilih **Open with Live Server**.
2. Akses aplikasi melalui browser di `[http://127.0.0.1:5500/index.html#/home](http://127.0.0.1:5500/index.html#/home)`.

---

## 🔌 Dokumentasi Endpoint REST API

### 1. Katalog Menu (`/api/menu`)
* **`GET /api/menu`** — Mengambil seluruh daftar menu dari tabel `menu_items`.
* **`POST /api/menu`** — Menambahkan menu baru ke database *(Admin)*.
  ```json
  {
    "name": "Matcha Latte",
    "category": "Tea",
    "price": 26000,
    "image": "img/menu/matcha.jpg",
    "desc": "Matcha Jepang dengan susu segar.",
    "popular": true,
    "best": false
  }
  ```
* **`PUT /api/menu/:id`** — Memperbarui informasi harga, kategori, atau status menu *(Admin)*.
* **`DELETE /api/menu/:id`** — Menghapus menu berdasarkan `id` *(Admin)*.

### 2. Profil Pelanggan (`/api/profile`)
* **`POST /api/profile`** — Menyimpan profil baru atau memperbarui profil yang sudah ada berdasarkan email (`ON DUPLICATE KEY UPDATE`).
  ```json
  {
    "name": "Faiz Muhammad",
    "email": "faiz@example.com",
    "note": "Less sugar, es batu sedang"
  }
  ```

### 3. Transaksi Pesanan (`/api/orders`)
* **`GET /api/orders`** — Mengambil 20 pesanan terbaru untuk dashboard kasir, atau memfilter riwayat pelanggan tertentu dengan parameter `?email=faiz@example.com`.
* **`POST /api/orders`** — Menyimpan transaksi baru ke tabel `orders` dan `order_items` menggunakan transaksi database.
  ```json
  {
    "customer": "Faiz Muhammad",
    "email": "faiz@example.com",
    "note": "Less sugar",
    "items": [
      { "id": "es-kopi-susu", "name": "Es Kopi Susu", "price": 22000, "qty": 2 }
    ],
    "subtotal": 44000,
    "discount": 8800,
    "total": 35200
  }
  ```
* **`PATCH /api/orders/:id/status`** — Memperbarui status pesanan *(Admin)*.
  ```json
  {
    "status": "Sedang Dibuat"
  }
  ```

### 4. Autentikasi Kasir (`/api/admin/login`)
* **`POST /api/admin/login`** — Memvalidasi PIN akses dashboard kasir (`#/admin`).
  ```json
  {
    "pin": "1234"
  }
  ```

---

## 🧪 Panduan Pengujian Fitur

| Skenario Uji | Langkah Pengujian | Hasil yang Diharapkan |
| :--- | :--- | :--- |
| **Promo Voucher** | Masukkan kode `PROMO2025` pada banner promo atau kotak voucher di `#/home` | Muncul notifikasi aktif dan total keranjang otomatis terpotong **20%** |
| **Checkout & WA** | Tambahkan menu ke keranjang → buka *Cart Drawer* → isi nama & email → klik kirim | Pesanan mendapat kode transaksi `KK-XXXXXX`, tersimpan di `#/orders`, dan membuka tab WhatsApp |
| **Sesi Akun** | Simpan profil di `#/profile` → cek ikon kanan atas & bottom bar → klik **Keluar Akun** | Ikon berubah menjadi inisial nama; saat logout muncul modal konfirmasi dan sesi dibersihkan |
| **Portal Kasir** | Buka tautan **Kasir** di footer (`#/admin`) → masukkan PIN `1234` → ubah status pesanan | Status pesanan langsung diperbarui di database MySQL dan terlihat di halaman pelanggan |

---

## 🔧 Troubleshooting

* **Status di `#/orders` masih bertuliskan *"Mode Lokal Browser"*:**
  Pastikan server Express di folder `server/` sudah dijalankan (`npm start`) di port `3000` dan kredensial MySQL pada file `server/.env` sudah sesuai.
* **Perubahan CSS/JS tidak langsung muncul di browser:**
  Lakukan *Hard Reload* menggunakan **`Ctrl + Shift + R`** (Windows/Linux) atau **`Cmd + Shift + R`** (macOS) untuk membersihkan cache Live Server.

---

## 👨‍💻 Pengembang

**Faiz Muhammad Ilham Hariry**
* Mahasiswa Teknik Informatika — UIN Sunan Gunung Djati Bandung
* GitHub: [@faizmmly](https://github.com/faizmmly)
* Portfolio: [faizmuhammadilham.my.id](https://faizmuhammadilham.my.id)

---

<div align="center">
  <sub>Dibuat dengan ☕ dan semangat Full-Stack Development — © 2026 Kopi Kenangan</sub>
</div>