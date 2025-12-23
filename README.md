# Bookshelf API - Dicoding Backend Submission

Proyek ini adalah aplikasi API sederhana untuk mengelola rak buku, dibangun menggunakan **Node.js** dan framework **Express.js**. Proyek ini merupakan pemenuhan kriteria submission untuk "Belajar Membuat Aplikasi Back-End Pemula dengan JavaScript" di Dicoding Indonesia.

## Fitur Utama

- **Pengelolaan Buku**: Mendukung operasi CRUD (Create, Read, Update, Delete) secara lengkap.
- **Validasi Input**: Memastikan setiap buku memiliki nama dan logika halaman baca yang benar (`readPage <= pageCount`).
- **Fitur Filter/Query**:
  - Mencari buku berdasarkan nama (case-insensitive).
  - Memfilter buku berdasarkan status selesai dibaca (`finished`).
  - Memfilter buku berdasarkan status sedang dibaca (`reading`).
- **Standardisasi Kode**: Menggunakan **ESLint v9** untuk memastikan kode bersih dan konsisten sesuai standar industri.

## Teknologi yang Digunakan

- **Runtime**: Node.js
- **Framework**: Express.js
- **Library ID**: nanoid (v3)
- **Linter**: ESLint v9

## Instalasi

1. Instalasi seluruh library yang dibutuhkan:
   ```bash
   npm install
   ```

## Cara Menjalankan

### Mode Development (dengan auto-reload)

```bash
npm run start-dev
```

### Mode Production

```bash
npm start
```

Server akan berjalan di `http://localhost:9000`

## Struktur Project

```
├── src/
│   ├── server.js       # File utama server
│   ├── routes.js       # Definisi routes
│   ├── handler.js      # Logic handler untuk setiap endpoint
│   ├── books.js        # Data penyimpanan buku (in-memory)
├── package.json        # Konfigurasi project
├── eslint.config.js    # Konfigurasi ESLint
└── README.md           # File dokumentasi (ini)
```

## Development Scripts

- `npm start` - Jalankan server
- `npm run start-dev` - Jalankan server dengan nodemon (auto-reload)

## Author

Baskoro Ramadhan
