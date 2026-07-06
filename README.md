# Pendaftaran Beasiswa BAJA

Prototype aplikasi web untuk mendukung proses pendaftaran, pemeriksaan dokumen, seleksi, dan pengumuman Beasiswa BAJA secara digital.

Aplikasi menyediakan tiga area akses:

- **Public** untuk melihat informasi beasiswa, mendaftar, dan login.
- **Administrator** untuk melihat seluruh pendaftar, memvalidasi akses, memverifikasi dokumen, mengelola status seleksi, dan mengelola pengumuman.
- **Peserta** untuk mengunggah berkas, memantau status pendaftaran, dan melihat hasil yang telah diposting administrator.

## Stack Teknologi

- HTML5 responsif.
- Tailwind CSS Play CDN.
- JavaScript native tanpa framework.
- Fetch API untuk membaca database JSON lokal.
- LocalStorage untuk simulasi session dan perubahan data sementara.
- JSON lokal di folder `data/` sebagai dummy database.

Project ini tidak menggunakan React, Vue, Angular, Svelte, jQuery, Bootstrap, npm package, build tool, backend, atau database server.

## Arsitektur Aplikasi

`index.html` merupakan pusat aplikasi. Halaman dimuat secara dinamis ke dalam `#mainContent` oleh router JavaScript.

Menu dan akses halaman disesuaikan dengan role pengguna:

- Public hanya dapat membuka halaman public.
- Administrator dapat membuka seluruh halaman admin dan melihat seluruh data.
- Peserta hanya dapat membuka halaman peserta dan melihat data berdasarkan `peserta_id` miliknya.
- Hasil seleksi hanya ditampilkan kepada peserta ketika `is_posted` bernilai `true`.

## Struktur Folder

```text
Pendaftaran BAJA/
|-- index.html
|-- README.md
|-- Agents.md
|-- docs/
|   |-- source-of-truth.md
|   |-- implementation-plan.md
|   `-- ui-guidelines.md
|-- assets/
|   |-- css/
|   |   `-- custom.css
|   |-- img/
|   |   `-- placeholder.svg
|   `-- js/
|       |-- api.js
|       |-- app.js
|       |-- auth.js
|       |-- config.js
|       |-- menu.js
|       |-- router.js
|       `-- utils.js
|-- data/
|   |-- users.json
|   |-- peserta.json
|   |-- pendaftar.json
|   |-- dokumen.json
|   |-- status-seleksi.json
|   |-- status-verifikasi-berkas.json
|   `-- pengumuman.json
|-- pages/
|   |-- public/
|   |   |-- home.html
|   |   |-- login.html
|   |   `-- register.html
|   |-- admin/
|   |   |-- dashboard.html
|   |   |-- pendaftar.html
|   |   |-- validasi-peserta.html
|   |   |-- verifikasi-berkas.html
|   |   |-- status-seleksi.html
|   |   `-- pengumuman.html
|   `-- peserta/
|       |-- dashboard.html
|       |-- upload-berkas.html
|       |-- status-pendaftaran.html
|       `-- pengumuman.html
`-- components/
    |-- card.html
    |-- empty-state.html
    |-- footer.html
    |-- modal.html
    |-- sidebar.html
    |-- table.html
    `-- topbar.html
```

## Menjalankan Secara Lokal

Aplikasi harus dijalankan melalui server lokal agar Fetch API dapat membaca file JSON. Jangan membuka `index.html` langsung melalui protokol `file://`.

### Opsi 1: VS Code Live Server

1. Buka folder project di VS Code.
2. Klik kanan `index.html`.
3. Pilih **Open with Live Server**.
4. Buka alamat yang diberikan Live Server, umumnya `http://127.0.0.1:5500`.

### Opsi 2: Python Local Server

Jalankan perintah berikut dari folder utama project:

```bash
python -m http.server 5500
```

Kemudian buka:

```text
http://localhost:5500
```

## Akun Dummy

Semua akun menggunakan password simulasi `123456`.

### Administrator

```text
Email: admin@baja.test
Password: 123456
```

### Peserta

```text
Email: andi@baja.test
Password: 123456
```

```text
Email: siti@baja.test
Password: 123456
```

## Catatan Front-End Only

- Aplikasi ini hanya prototype front-end, bukan aplikasi production.
- Login dan role guard hanya simulasi di sisi browser.
- Session pengguna disimpan di LocalStorage.
- Upload file hanya menyimpan nama dan status file sebagai simulasi; file tidak dikirim ke server.
- Perubahan status, catatan, posting hasil, dan pengumuman disimpan sementara di LocalStorage.
- Perubahan data tidak ditulis permanen ke file JSON.
- Email persetujuan atau notifikasi hanya berupa simulasi pesan UI.
- Data dan password yang tersedia merupakan data dummy untuk development.

## Batasan Aplikasi

- Tidak memiliki autentikasi dan otorisasi server-side.
- LocalStorage dapat dibaca dan diubah melalui browser sehingga tidak aman untuk data sensitif.
- Tidak tersedia penyimpanan database permanen atau sinkronisasi antarperangkat.
- Tidak tersedia upload, penyimpanan, pemindaian, atau pengunduhan dokumen sungguhan.
- Form pendaftaran tidak membuat akun permanen di server.
- Tidak tersedia pengiriman email, OTP, reset password, atau notifikasi sungguhan.
- Role guard front-end bukan pengganti pengamanan endpoint pada aplikasi production.
- Data dapat kembali ke kondisi awal ketika LocalStorage dibersihkan.

## Rencana Pengembangan Backend dan API

Tahap lanjutan dapat mengembangkan:

1. REST API atau GraphQL untuk autentikasi, peserta, dokumen, seleksi, dan pengumuman.
2. Database server dengan relasi user, peserta, pendaftaran, dokumen, dan status seleksi.
3. Autentikasi aman menggunakan password hashing, session server atau token, dan role-based access control.
4. Endpoint yang memastikan peserta hanya dapat membaca dan mengubah data miliknya sendiri.
5. Object storage untuk upload dokumen dengan validasi format, ukuran, dan pemindaian keamanan.
6. Audit log untuk perubahan status, catatan administrator, dan posting hasil.
7. Layanan email atau notifikasi untuk validasi akun, perbaikan dokumen, dan hasil seleksi.
8. Validasi server-side, rate limiting, perlindungan CSRF/XSS, dan pengelolaan konfigurasi rahasia.
9. Automated testing, deployment pipeline, monitoring, backup, dan pemulihan data.

## Troubleshooting

### Data JSON gagal dimuat

Pastikan aplikasi berjalan melalui Live Server atau Python local server dan seluruh file di folder `data/` tersedia.

### Session atau perubahan simulasi tidak sesuai

Bersihkan LocalStorage untuk origin aplikasi melalui Developer Tools browser, kemudian muat ulang halaman.

### Tampilan Tailwind tidak muncul

Tailwind CSS menggunakan Play CDN. Pastikan perangkat memiliki koneksi internet saat aplikasi dimuat.

---

**Versi:** Prototype Front-End 1.0  
**Status:** Phase 24 - Final Review dan Cleanup
