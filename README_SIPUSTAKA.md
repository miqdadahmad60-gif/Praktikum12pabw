# SiPustaka — Laravel REST API + ReactJS

Project ini menggunakan Laravel sebagai REST API dan React + Vite sebagai frontend.

## 1. Menjalankan backend Laravel

Buka terminal di folder `praktikum_laravel_707012500028` (folder yang berisi `artisan`).

1. Pastikan konfigurasi database pada `.env` sesuai dengan MySQL lokal.
2. Pastikan `APP_URL=http://localhost:8000` dan `FRONTEND_URL=http://localhost:5173`.
3. Jalankan:
   ```bash
   php artisan migrate
   php artisan storage:link
   php artisan serve
   ```
4. API berjalan di `http://localhost:8000/api`.

Jika dependency Laravel belum tersedia:
```bash
composer install
```

## 2. Menjalankan frontend React

Buka terminal kedua:
```bash
cd praktikum_react_707012500028
npm install
npm run dev
```
Frontend berjalan di `http://localhost:5173`. URL API disetel pada `.env` frontend melalui `VITE_API_URL=http://localhost:8000/api`.

## 3. Fitur

- Katalog dan detail buku publik.
- Registrasi, login, logout menggunakan Laravel Sanctum Bearer Token.
- Token disimpan di `localStorage` dan diverifikasi melalui `GET /api/auth/me`.
- Tambah, edit, dan hapus buku untuk pengguna login.
- Upload sampul JPG/JPEG/PNG maksimal 2 MB dengan pratinjau.
- Peminjaman buku, daftar peminjaman milik pengguna, dan pengembalian buku.
- Stok buku berkurang saat dipinjam dan bertambah saat dikembalikan.
- Validasi API dan pesan error ditampilkan di frontend.

## 4. Endpoint utama

| Method | Endpoint | Akses |
|---|---|---|
| POST | `/api/auth/register` | Publik |
| POST | `/api/auth/login` | Publik |
| GET | `/api/auth/me` | Login |
| POST | `/api/auth/logout` | Login |
| GET | `/api/books` | Publik |
| GET | `/api/books/{id}` | Publik |
| GET | `/api/books/{id}/cover` | Publik |
| POST | `/api/books` | Login |
| PATCH | `/api/books/{id}` | Login |
| DELETE | `/api/books/{id}` | Login |
| GET | `/api/loans` | Login |
| POST | `/api/loans` | Login |
| PATCH | `/api/loans/{id}/return` | Login |

## 5. Checklist pengujian dan bukti tangkapan layar

Lakukan pengujian melalui browser setelah backend dan frontend berjalan. Simpan tangkapan layar untuk setiap skenario berikut sebagai bukti praktikum:

1. Registrasi berhasil dan validasi email/password.
2. Login berhasil, refresh halaman (sesi tetap aktif), dan logout.
3. Katalog serta detail buku dapat dibuka tanpa login.
4. Tombol tambah/ubah/hapus hanya tampil saat login.
5. Tambah buku dengan sampul valid dan pratinjau.
6. Uji sampul dengan format tidak didukung dan ukuran lebih dari 2 MB.
7. Uji validasi 422 dengan mengosongkan field wajib.
8. Peminjaman berhasil dan stok berkurang.
9. Daftar peminjaman hanya menampilkan data pengguna yang login.
10. Pengembalian mengubah status menjadi `Dikembalikan` dan stok bertambah.
11. Akses endpoint terlindungi tanpa token (401).
12. Uji ID buku/peminjaman tidak ada (404), stok habis (409), dan server tidak aktif (pesan koneksi).

Catatan: tangkapan layar harus diambil dari browser lokal setelah skenario benar-benar dijalankan. Jangan menggunakan gambar simulasi sebagai bukti pengujian.
