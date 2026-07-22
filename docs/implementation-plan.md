# IMPLEMENTATION PLAN

# Aplikasi Pendaftaran Beasiswa BAJA

Versi: 1.0
Mode: Front-End First
Target Eksekutor: Codex
Stack: HTML Responsive, Tailwind CSS Play CDN, JavaScript Native

---

## 1. Prinsip Eksekusi Utama

Codex wajib membangun aplikasi secara bertahap berdasarkan urutan fase dalam dokumen ini.

Setiap fase harus selesai dan dapat diuji sebelum masuk ke fase berikutnya.

### Aturan utama:

1. Jangan menggunakan framework.
2. Jangan menggunakan React, Vue, Angular, Svelte, atau sejenisnya.
3. Jangan menggunakan Vite, Webpack, npm package, atau build tools.
4. Gunakan HTML responsive.
5. Gunakan Tailwind CSS Play CDN.
6. Gunakan JavaScript native.
7. Gunakan dummy database lokal dalam folder `/data`.
8. Gunakan Fetch API untuk membaca file JSON.
9. Gunakan LocalStorage untuk simulasi session login.
10. Seluruh halaman dipanggil dinamis dari `index.html`.
11. Menu harus berubah berdasarkan role user.
12. Peserta hanya boleh melihat data miliknya sendiri.
13. Admin boleh melihat seluruh data.

---

# PHASE 0

# Persiapan dan Validasi Requirement

## Tujuan

Memastikan Codex memahami ruang lingkup aplikasi sebelum menulis kode.

## Instruksi untuk Codex

Baca dan pahami dokumen berikut sebagai sumber utama:

* Source of Truth / PRD Aplikasi Pendaftaran Beasiswa BAJA.
* Implementation Plan ini.
* Requirement utama aplikasi BAJA.

## Output Phase 0

Codex harus menghasilkan ringkasan internal yang memastikan:

* Aplikasi adalah front-end only.
* Data menggunakan JSON lokal.
* Tidak ada backend.
* Tidak ada framework.
* Ada empat role: peserta, verificator, administrator, dan manager.
* Menu dinamis dipanggil dari `index.html`.
* Peserta hanya dapat melihat data dirinya sendiri.

## Checklist Phase 0

* [ ] Requirement sudah dipahami.
* [ ] Tidak ada stack tambahan.
* [ ] Tidak ada backend.
* [ ] Tidak ada framework.
* [ ] Siap membuat struktur project.

---

# PHASE 1

# Membuat Struktur Project

## Tujuan

Membuat fondasi folder dan file aplikasi.

## Instruksi untuk Codex

Buat struktur project berikut:

```text
baja-scholarship-app/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── custom.css
│   ├── js/
│   │   ├── app.js
│   │   ├── auth.js
│   │   ├── router.js
│   │   ├── menu.js
│   │   ├── api.js
│   │   ├── utils.js
│   │   └── config.js
│   └── img/
│       └── placeholder.svg
├── data/
│   ├── users.json
│   ├── peserta.json
│   ├── pendaftar.json
│   ├── dokumen.json
│   ├── status-seleksi.json
│   ├── status-verifikasi-berkas.json
│   └── pengumuman.json
├── pages/
│   ├── public/
│   │   ├── home.html
│   │   ├── login.html
│   │   └── register.html
│   ├── admin/
│   │   ├── dashboard.html
│   │   ├── pendaftar.html
│   │   ├── validasi-peserta.html
│   │   ├── verifikasi-berkas.html
│   │   ├── status-seleksi.html
│   │   └── pengumuman.html
│   └── peserta/
│       ├── dashboard.html
│       ├── upload-berkas.html
│       ├── status-pendaftaran.html
│       └── pengumuman.html
└── components/
    ├── sidebar.html
    ├── topbar.html
    ├── footer.html
    ├── card.html
    ├── table.html
    ├── modal.html
    └── empty-state.html
```

## Output Phase 1

* Struktur folder dibuat lengkap.
* Semua file dasar dibuat.
* File kosong boleh dibuat terlebih dahulu.
* `index.html` sudah memiliki Tailwind CDN.

## Checklist Phase 1

* [ ] `index.html` tersedia.
* [ ] Folder `assets/js` tersedia.
* [ ] Folder `data` tersedia.
* [ ] Folder `pages/public` tersedia.
* [ ] Folder `pages/admin` tersedia.
* [ ] Folder `pages/peserta` tersedia.
* [ ] Folder `components` tersedia.
* [ ] Tailwind CSS Play CDN sudah dipasang di `index.html`.

---

# PHASE 2

# Membuat Layout Utama di index.html

## Tujuan

Menjadikan `index.html` sebagai pusat aplikasi.

## Instruksi untuk Codex

Isi `index.html` dengan layout dasar:

* Sidebar container.
* Topbar container.
* Main content container.
* Footer container.
* Script JavaScript utama.
* Tailwind CDN.

Contoh struktur wajib:

```html
<div id="app" class="min-h-screen bg-slate-50">
  <div id="sidebar"></div>

  <div class="lg:pl-72">
    <div id="topbar"></div>

    <main id="mainContent" class="p-4 sm:p-6 lg:p-8">
      <!-- Dynamic page content -->
    </main>

    <div id="footer"></div>
  </div>
</div>
```

Script wajib dipanggil di bagian bawah body:

```html
<script src="./assets/js/config.js"></script>
<script src="./assets/js/api.js"></script>
<script src="./assets/js/utils.js"></script>
<script src="./assets/js/auth.js"></script>
<script src="./assets/js/menu.js"></script>
<script src="./assets/js/router.js"></script>
<script src="./assets/js/app.js"></script>
```

## Output Phase 2

* Layout utama responsif.
* Area `mainContent` siap memuat halaman dinamis.
* Semua file JS sudah dipanggil dengan urutan benar.

## Checklist Phase 2

* [ ] Ada `#sidebar`.
* [ ] Ada `#topbar`.
* [ ] Ada `#mainContent`.
* [ ] Ada `#footer`.
* [ ] Semua script JS dipanggil.
* [ ] Tidak ada framework.
* [ ] Tidak ada dependency tambahan.

---

# PHASE 3

# Membuat Dummy Database Lokal

## Tujuan

Membuat database dummy lokal untuk simulasi data aplikasi.

## Instruksi untuk Codex

Buat file JSON berikut di folder `/data`:

1. `users.json`
2. `peserta.json`
3. `pendaftar.json`
4. `dokumen.json`
5. `status-seleksi.json`
6. `status-verifikasi-berkas.json`
7. `pengumuman.json`

## Ketentuan Data

### users.json

Minimal berisi:

* 1 admin.
* 2 peserta.
* Password dummy semua user: `123456`.

Akun wajib:

```text
Email: admin@baja.test
Password: 123456
Role: administrator
```

```text
Email: andi@baja.test
Password: 123456
Role: peserta
```

```text
Email: siti@baja.test
Password: 123456
Role: peserta
```

### pendaftar.json

Minimal berisi 10 data dummy pendaftar.

Setiap data memiliki:

* id
* nama_lengkap
* nik
* email
* no_hp
* id_orang_tua_bn
* nama_orang_tua
* jenjang_pendidikan
* asal_sekolah_universitas
* status_kepegawaian
* alamat
* status_validasi_admin
* catatan_admin
* tanggal_daftar

### dokumen.json

Harus berisi data dokumen peserta dengan jenis:

* ktp_kartu_pelajar
* bn_orang_tua
* kartu_keluarga
* surat_aktif_kuliah
* transkrip_nilai

### status-seleksi.json

Harus memiliki field:

* id
* peserta_id
* status_seleksi
* catatan_admin
* is_posted
* posted_at

### status-verifikasi-berkas.json

Harus memiliki field:

* id
* peserta_id
* total_dokumen
* dokumen_valid
* dokumen_tidak_valid
* dokumen_perlu_perbaikan
* status_akhir_berkas
* is_posted
* posted_at

### pengumuman.json

Minimal berisi 3 pengumuman dummy.

## Output Phase 3

* Semua file JSON tersedia.
* Relasi antar data menggunakan `id`, `user_id`, dan `peserta_id`.
* Minimal 10 pendaftar tersedia.
* Data cukup realistis untuk demo dashboard dan tabel.

## Checklist Phase 3

* [ ] `users.json` tersedia.
* [ ] `peserta.json` tersedia.
* [ ] `pendaftar.json` tersedia dengan minimal 10 data.
* [ ] `dokumen.json` tersedia.
* [ ] `status-seleksi.json` tersedia.
* [ ] `status-verifikasi-berkas.json` tersedia.
* [ ] `pengumuman.json` tersedia.
* [ ] Relasi data konsisten.
* [ ] Password dummy adalah `123456`.

---

# PHASE 4

# Membuat Core Configuration dan API Helper

## Tujuan

Membuat dasar komunikasi data dari JSON lokal.

## File yang dikerjakan

* `assets/js/config.js`
* `assets/js/api.js`

## Instruksi untuk Codex

### config.js

Buat konfigurasi path data:

```javascript
const CONFIG = {
  appName: "Pendaftaran Beasiswa BAJA",
  dataPath: "./data/",
  defaultPage: "public/home.html",
  sessionKey: "baja_current_user"
};
```

### api.js

Buat helper untuk mengambil data JSON:

```javascript
async function getData(fileName) {
  const response = await fetch(`${CONFIG.dataPath}${fileName}`);
  if (!response.ok) {
    throw new Error(`Gagal mengambil data: ${fileName}`);
  }
  return await response.json();
}
```

Buat fungsi khusus:

* `getUsers()`
* `getPeserta()`
* `getPendaftar()`
* `getDokumen()`
* `getStatusSeleksi()`
* `getStatusVerifikasiBerkas()`
* `getPengumuman()`

## Output Phase 4

* Data JSON dapat dibaca dari JavaScript.
* Error fetch ditangani dengan baik.
* API helper siap digunakan halaman lain.

## Checklist Phase 4

* [ ] `CONFIG` tersedia.
* [ ] `getData()` tersedia.
* [ ] Semua fungsi getter data tersedia.
* [ ] Error handling tersedia.
* [ ] Tidak ada library tambahan.

---

# PHASE 5

# Membuat Utility Functions

## Tujuan

Membuat fungsi bantu agar kode tidak berulang.

## File yang dikerjakan

* `assets/js/utils.js`

## Fungsi wajib

Buat fungsi:

* `formatDate(dateString)`
* `showToast(message, type)`
* `renderBadge(status)`
* `showLoading(targetElement)`
* `showEmptyState(message)`
* `validateEmail(email)`
* `isNumeric(value)`
* `isEightDigitBN(value)`
* `setPageTitle(title)`
* `openModal(content)`
* `closeModal()`

## Aturan Badge Status

Gunakan warna:

* Hijau untuk: Valid, Diterima, Sudah Diposting, Akses Disetujui.
* Kuning untuk: Menunggu, Dalam Seleksi, Perlu Perbaikan.
* Merah untuk: Ditolak, Tidak Valid, Tidak Diterima.
* Biru untuk: Diproses, Lolos Administrasi.
* Abu-abu untuk: Belum Upload, Belum Diposting, Belum Diproses.

## Output Phase 5

* Utility function siap digunakan di semua halaman.
* Badge status tampil konsisten.
* Toast notification tersedia.

## Checklist Phase 5

* [ ] `formatDate()` tersedia.
* [ ] `showToast()` tersedia.
* [ ] `renderBadge()` tersedia.
* [ ] Validasi email tersedia.
* [ ] Validasi angka tersedia.
* [ ] Validasi BN 8 digit tersedia.
* [ ] Modal helper tersedia.

---

# PHASE 6

Halaman tambahan lintas role yang wajib tersedia: `pages/verificator/dashboard.html`, `pages/manager/dashboard.html`, `pages/manager/role-access.html`, dan `pages/admin/audit-trail.html`.

# Membuat Sistem Auth dan Session

## Tujuan

Membuat login dummy berdasarkan `users.json`.

## File yang dikerjakan

* `assets/js/auth.js`

## Fungsi wajib

Buat fungsi:

* `login(email, password, requestedRole)`
* `logout()`
* `getCurrentUser()`
* `setCurrentUser(user)`
* `isAuthenticated()`
* `hasRole(role)`
* `protectRoute(allowedRoles)`
* `redirectAfterLogin(user)`

## Aturan Login

1. Login menggunakan email, password, dan pilihan Role Akses.
2. Password dummy adalah `123456`.
3. Data login dibaca dari `users.json`.
4. Session disimpan di LocalStorage.
5. Administrator diarahkan ke dashboard Reviewer.
6. Peserta diarahkan ke dashboard peserta.
7. Verificator diarahkan ke dashboard Verificator.
8. Manager diarahkan ke dashboard Manager.
9. Role pilihan wajib sama dengan role akun dan harus aktif.
7. Peserta dengan status belum disetujui tidak boleh login.
8. Jika login gagal, tampilkan toast error.

## Output Phase 6

* Login admin berfungsi.
* Login peserta berfungsi.
* Login verificator dan manager berfungsi.
* Logout berfungsi.
* Session tersimpan di LocalStorage.
* Role dapat dikenali.

## Checklist Phase 6

* [ ] Admin bisa login.
* [ ] Peserta approved bisa login.
* [ ] Verificator dan Manager bisa login ke dashboard masing-masing.
* [ ] Login ditolak saat role pilihan tidak sesuai atau sedang nonaktif.
* [ ] Peserta pending tidak bisa login.
* [ ] Logout menghapus session.
* [ ] Redirect berdasarkan role berjalan.
* [ ] Session menggunakan key `baja_current_user`.

---

# PHASE 7

# Membuat Menu Dinamis Berdasarkan Role

## Tujuan

Membuat sidebar/menu yang berubah sesuai role pengguna.

## File yang dikerjakan

* `assets/js/menu.js`

## Instruksi untuk Codex

Buat lima konfigurasi menu:

1. Public menu.
2. Admin menu.
3. Peserta menu.
4. Verificator menu.
5. Manager menu.

## Public Menu

* Beranda
* Daftar
* Login

## Admin Menu

* Dashboard
* Data Pendaftar
* Validasi Peserta
* Verifikasi Berkas
* Status Seleksi
* Pengumuman
* Logout

## Peserta Menu

* Dashboard
* Upload Berkas
* Status Pendaftaran
* Pengumuman
* Logout

## Verificator Menu

* Dashboard
* Verifikasi Berkas
* Status Seleksi
* Logout

Dashboard Verificator wajib memuat ringkasan Total Peserta, Dalam Proses, Sudah Diposting, dan Diterima serta tabel status seleksi terbaru. Halaman Verifikasi Berkas dan Status Seleksi harus menggunakan implementasi halaman Administrator yang sama untuk mencegah duplikasi dan perbedaan perilaku.

## Manager Menu

* Dashboard
* Kelola Role
* Audit Trail
* Logout

## Dashboard Manager

* Tampilkan delapan statistik utama dengan definisi yang sama seperti Dashboard Administrator.
* Tampilkan tabel seluruh peserta dengan ID peserta, nama, email, status seleksi, status posting, dan waktu pembaruan.
* Seluruh elemen Dashboard Manager bersifat view only tanpa tombol edit, posting, atau perubahan status.

## Kelola Role Manager

* Sumber data wajib berasal dari tabel `users` database `baja_scholarship` melalui endpoint Manager.
* Urutan role: manager, administrator, verificator, peserta.
* Setiap baris menyediakan Aktifkan/Nonaktifkan, Edit, dan Hapus.
* Akun Manager yang sedang login tidak boleh menghapus dirinya sendiri.
* Setiap perubahan menghasilkan audit trail.
* Gunakan `GET /api/dashboard/manager`, `GET /api/users`, `PATCH /api/users/:id`, dan `DELETE /api/users/:id`.
* Endpoint Dashboard Manager hanya membaca data; endpoint mutasi user wajib dilindungi role `manager`.

## Fungsi wajib

* `getMenuByRole(role)`
* `renderMenu()`
* `setActiveMenu(pagePath)`
* `handleMenuClick(menuItem)`

## Output Phase 7

* Menu public tampil saat belum login.
* Menu admin tampil setelah admin login.
* Menu peserta tampil setelah peserta login.
* Menu verificator dan manager tampil sesuai role.
* Tombol logout bekerja.
* Active menu berubah sesuai halaman.

## Checklist Phase 7

* [ ] Public menu tampil.
* [ ] Admin menu tampil.
* [ ] Peserta menu tampil.
* [ ] Verificator menu tampil.
* [ ] Manager menu tampil.
* [ ] Logout tersedia.
* [ ] Menu aktif terlihat.
* [ ] Menu responsif di mobile.

---

# PHASE 8

# Membuat Router Dinamis

## Tujuan

Membuat sistem pemanggilan halaman dinamis ke `mainContent`.

## File yang dikerjakan

* `assets/js/router.js`

## Fungsi wajib

* `loadPage(pagePath)`
* `navigateTo(pagePath)`
* `renderLayoutByRole(role)`
* `showUnauthorizedPage()`
* `showNotFoundPage()`
* `initRoute()`

## Aturan Routing

1. Semua halaman dimuat ke `#mainContent`.
2. Halaman public boleh diakses tanpa login.
3. Halaman admin hanya boleh diakses role administrator.
4. Halaman peserta hanya boleh diakses role peserta.
5. Jika role tidak sesuai, tampilkan halaman unauthorized.
6. Jika file halaman tidak ditemukan, tampilkan halaman not found.

## Output Phase 8

* Halaman dapat berpindah tanpa reload penuh.
* Role guard aktif.
* Unauthorized page tersedia.
* Not found page tersedia.

## Checklist Phase 8

* [ ] Public page bisa dibuka.
* [ ] Admin page dilindungi.
* [ ] Peserta page dilindungi.
* [ ] Unauthorized page tampil jika akses salah.
* [ ] Not found page tampil jika page tidak ada.
* [ ] `mainContent` berubah sesuai menu.

---

# PHASE 9

# Membuat Halaman Public

## Tujuan

Membuat halaman awal, register, dan login.

## File yang dikerjakan

* `pages/public/home.html`
* `pages/public/register.html`
* `pages/public/login.html`

## 9.1 Home

Isi halaman:

* Hero section.
* Penjelasan singkat BAJA.
* Alur pendaftaran.
* CTA Daftar Sekarang.
* CTA Login.
* Informasi dokumen yang dibutuhkan.

## 9.2 Register

Field wajib:

* Nama Lengkap
* No NIK
* Email
* No HP Peserta
* ID Orang Tua / BN
* Nama Orang Tua
* Jenjang Pendidikan
* Asal Sekolah/Universitas
* IPK
* Status Kepegawaian
* Alamat Rumah
* Password
* Konfirmasi Password

Validasi:

* Semua field wajib.
* Email valid.
* NIK angka.
* No HP angka.
* BN 8 digit angka.
* IPK angka pada rentang 0,00 sampai 4,00, maksimal dua angka desimal.
* Password minimal 6 karakter.
* Konfirmasi password sama.

Catatan:

Karena front-end only, data register cukup disimulasikan. Tampilkan toast bahwa data berhasil dikirim dan menunggu validasi admin.
Jika pendaftaran peserta baru dinonaktifkan admin, tampilkan alert pendaftaran ditutup, disable seluruh input, dan cegah submit.

## 9.3 Login

Field:

* Email
* Password

Aturan:

* Login membaca `users.json`.
* Password dummy `123456`.
* Redirect sesuai role.

## Output Phase 9

* Public user dapat melihat home.
* Form register tersedia.
* Form register dapat dikunci saat pendaftaran dinonaktifkan admin.
* Validasi form register berjalan.
* Login admin/peserta berjalan.

## Checklist Phase 9

* [ ] Home selesai.
* [ ] Register selesai.
* [ ] Register menampilkan status ditutup saat pendaftaran dinonaktifkan.
* [ ] Login selesai.
* [ ] Validasi register berjalan.
* [ ] Login membaca `users.json`.
* [ ] Toast sukses/error tampil.

---

# PHASE 10

# Membuat Halaman Admin Dashboard

## Tujuan

Membuat dashboard ringkasan untuk administrator.

## File yang dikerjakan

* `pages/admin/dashboard.html`

## Konten wajib

Statistik card:

* Total pendaftar.
* Menunggu validasi.
* Akses disetujui.
* Dokumen menunggu verifikasi.
* Dokumen valid.
* Perlu perbaikan.
* Hasil belum diposting.
* Pengumuman aktif.

Komponen tambahan:

* Tabel pendaftar terbaru.
* Quick action.
* Grafik sederhana berbasis HTML/CSS.
* Ringkasan status seleksi.

## Output Phase 10

* Dashboard admin informatif.
* Statistik dihitung dari JSON.
* Tabel pendaftar terbaru tampil.

## Checklist Phase 10

* [ ] Statistik card tampil.
* [ ] Data dihitung dari JSON.
* [ ] Pendaftar terbaru tampil.
* [ ] Quick action tersedia.
* [ ] Responsif mobile.

---

# PHASE 11

# Membuat Halaman Data Pendaftar

## Tujuan

Menampilkan seluruh data pendaftar untuk admin.

## File yang dikerjakan

* `pages/admin/pendaftar.html`

## Fitur wajib

* Tabel seluruh pendaftar.
* Tombol aktifkan pendaftaran peserta baru.
* Tombol nonaktifkan pendaftaran peserta baru.
* Search nama, NIK, email.
* Filter status validasi.
* Tombol detail.
* Badge status.
* Modal detail pendaftar.

## Kolom tabel

* Nama
* NIK
* Email
* No HP
* Nama Orang Tua
* Jenjang Pendidikan
* Asal Sekolah/Universitas
* Status Kepegawaian
* Status Validasi
* Tanggal Daftar
* Aksi

## Output Phase 11

* Admin dapat melihat semua pendaftar.
* Admin dapat mengaktifkan dan menonaktifkan pendaftaran peserta baru.
* Search dan filter berjalan.
* Detail pendaftar tampil di modal.

## Checklist Phase 11

* [ ] Tabel tampil.
* [ ] Tombol aktif/nonaktif pendaftaran berjalan.
* [ ] Search berjalan.
* [ ] Filter berjalan.
* [ ] Badge status tampil.
* [ ] Modal detail tampil.
* [ ] Responsif mobile.

---

# PHASE 12

# Membuat Halaman Validasi Peserta

## Tujuan

Membuat halaman untuk menyetujui atau menolak akses calon peserta.

## File yang dikerjakan

* `pages/admin/validasi-peserta.html`

## Fitur wajib

* Daftar peserta menunggu validasi.
* Tombol Setujui Akses.
* Tombol Tolak Akses.
* Catatan admin.
* Simulasi kirim email persetujuan.
* Toast notification.
* Card menunggu validasi compact, dua kolom pada tablet dan tiga kolom pada desktop lebar.
* Audit trail setiap keputusan berisi pelaku, waktu, pendaftar, status sebelum/sesudah, dan catatan.

## Aturan

Jika admin klik Setujui Akses:

* Status berubah di state sementara.
* Tampilkan toast:

```text
Akses peserta disetujui. Simulasi email persetujuan telah dikirim.
```

Jika admin klik Tolak Akses:

* Status berubah di state sementara.
* Tampilkan toast:

```text
Akses peserta ditolak.
```

Catatan:

Perubahan tidak perlu menulis ke file JSON karena front-end only.

## Output Phase 12

* Validasi peserta dapat disimulasikan.
* Status berubah di state sementara.
* Notifikasi tampil.

## Checklist Phase 12

* [ ] Daftar validasi tampil.
* [ ] Tombol setujui tersedia.
* [ ] Tombol tolak tersedia.
* [ ] Catatan admin tersedia.
* [ ] Toast simulasi email tampil.
* [ ] Status berubah di UI.
* [ ] Card menunggu validasi tampil compact dan responsif.
* [ ] Setiap keputusan validasi menghasilkan audit trail.

---

# PHASE 13

# Membuat Halaman Verifikasi Berkas

## Tujuan

Membuat halaman admin untuk memverifikasi dokumen peserta.

## File yang dikerjakan

* `pages/admin/verifikasi-berkas.html`

## Fitur wajib

* Daftar card peserta compact tiga kolom pada desktop lebar.
* ID Pendaftar tampil pada setiap card peserta.
* Detail dokumen peserta.
* Status tiap dokumen.
* Ubah status dokumen.
* Catatan admin.
* Badge status.
* Modal detail dokumen.
* Audit trail untuk setiap penyimpanan status/catatan dokumen.

## Status dokumen

* Belum Upload
* Menunggu Verifikasi
* Valid
* Tidak Valid
* Perlu Perbaikan

## Output Phase 13

* Admin dapat melihat dokumen peserta.
* Admin dapat mengubah status dokumen secara simulasi.
* Catatan admin dapat diberikan.
* UI memperlihatkan status dokumen dengan jelas.

## Checklist Phase 13

* [ ] Tabel peserta tampil.
* [ ] Dokumen peserta tampil.
* [ ] Status dokumen tampil.
* [ ] Ubah status dokumen tersedia.
* [ ] Catatan admin tersedia.
* [ ] Modal detail berjalan.
* [ ] ID Pendaftar tampil dan daftar peserta menggunakan tiga kolom pada desktop lebar.
* [ ] Audit trail menyimpan pelaku, waktu, objek, nilai sebelum/sesudah, dan catatan.

---

# PHASE 14

# Membuat Halaman Status Seleksi Admin

## Tujuan

Membuat halaman admin untuk mengatur status seleksi dan posting hasil.

## File yang dikerjakan

* `pages/admin/status-seleksi.html`

## Fitur wajib

* Tabel peserta.
* Ubah status seleksi.
* Catatan admin.
* Posting hasil satu per satu.
* Posting semua hasil.
* Badge status seleksi.
* Badge status posting.

## Status seleksi

* Belum Diproses
* Dalam Seleksi
* Lolos Administrasi
* Tidak Lolos Administrasi
* Diterima
* Tidak Diterima
* Cadangan

## Aturan posting

Jika `is_posted = false`, hasil belum tampil ke peserta.

Jika `is_posted = true`, hasil tampil ke peserta.

## Output Phase 14

* Admin dapat mengelola status seleksi.
* Admin dapat posting hasil satu per satu.
* Admin dapat posting seluruh hasil.
* Status posting terlihat jelas.

## Checklist Phase 14

* [ ] Tabel status seleksi tampil.
* [ ] Ubah status seleksi tersedia.
* [ ] Catatan admin tersedia.
* [ ] Posting satu per satu berjalan.
* [ ] Posting semua berjalan.
* [ ] Badge status posting tampil.

---

# PHASE 15

# Membuat Halaman Pengumuman Admin

## Tujuan

Membuat halaman admin untuk mengelola pengumuman dummy.

## File yang dikerjakan

* `pages/admin/pengumuman.html`

## Fitur wajib

* Tabel pengumuman.
* Tambah pengumuman dummy.
* Edit pengumuman dummy.
* Aktif/nonaktif pengumuman dummy.
* Badge status aktif/nonaktif.
* Toast notification.

## Catatan

Karena front-end only, perubahan cukup disimpan di state sementara atau LocalStorage.

## Output Phase 15

* Admin dapat melihat pengumuman.
* Admin dapat simulasi tambah/edit/nonaktif pengumuman.
* Pengumuman aktif dapat ditampilkan di halaman peserta.

## Checklist Phase 15

* [ ] Tabel pengumuman tampil.
* [ ] Tambah dummy tersedia.
* [ ] Edit dummy tersedia.
* [ ] Aktif/nonaktif tersedia.
* [ ] Toast tampil.
* [ ] Data aktif bisa dibaca halaman peserta.

---

# PHASE 16

# Membuat Dashboard Peserta

## Tujuan

Membuat dashboard khusus peserta.

## File yang dikerjakan

* `pages/peserta/dashboard.html`

## Konten wajib

* Nama peserta.
* Status akses.
* Status upload berkas.
* Status verifikasi berkas.
* Status seleksi jika sudah diposting.
* Pengumuman terbaru aktif.

## Aturan penting

Peserta hanya dapat melihat data miliknya sendiri berdasarkan `peserta_id`.

Jika hasil belum diposting, tampilkan:

```text
Hasil validasi belum diposting oleh admin.
```

## Output Phase 16

* Dashboard peserta tampil.
* Data peserta sesuai user login.
* Tidak ada data peserta lain yang muncul.

## Checklist Phase 16

* [ ] Nama peserta tampil.
* [ ] Status akses tampil.
* [ ] Status berkas tampil.
* [ ] Status seleksi tampil jika posted.
* [ ] Peserta hanya melihat data sendiri.
* [ ] Pengumuman aktif tampil.

---

# PHASE 17

# Membuat Halaman Upload Berkas Peserta

## Tujuan

Membuat halaman upload dokumen secara simulasi.

## File yang dikerjakan

* `pages/peserta/upload-berkas.html`

## Dokumen wajib

* KTP/Kartu Pelajar
* BN Orang Tua
* Kartu Keluarga
* Surat Keterangan Aktif Kuliah
* Transkrip Nilai
* Akreditasi Sekolah/Universitas
* Nomor Rekening Bank
* Status Kepegawaian

## Fitur wajib

* Input file untuk setiap dokumen.
* Tampilkan nama file setelah dipilih.
* Status berubah menjadi Menunggu Verifikasi.
* Toast upload sukses.
* Simpan simulasi upload di state sementara atau LocalStorage.

## Catatan

File tidak benar-benar di-upload ke server.

## Output Phase 17

* Peserta dapat memilih file.
* Nama file tampil.
* Status upload berubah di UI.

## Checklist Phase 17

* [ ] Semua input dokumen tersedia.
* [ ] Nama file tampil.
* [ ] Status berubah.
* [ ] Toast sukses tampil.
* [ ] Tidak ada upload server.

---

# PHASE 18

# Membuat Halaman Status Pendaftaran Peserta

## Tujuan

Membuat halaman peserta untuk melihat status pendaftaran, berkas, dan seleksi.

## File yang dikerjakan

* `pages/peserta/status-pendaftaran.html`

## Konten wajib

* Data profil peserta.
* Status akses.
* Status dokumen.
* Status verifikasi berkas.
* Catatan admin jika sudah diposting.
* Status seleksi jika sudah diposting.

## Aturan

Jika hasil validasi belum diposting:

```text
Hasil validasi belum diposting oleh admin.
```

Jika sudah diposting:

* Tampilkan status verifikasi.
* Tampilkan status seleksi.
* Tampilkan catatan admin.

## Output Phase 18

* Peserta dapat melihat status dirinya sendiri.
* Hasil validasi hanya tampil jika sudah diposting.
* Catatan admin hanya tampil jika sudah diposting.

## Checklist Phase 18

* [ ] Profil peserta tampil.
* [ ] Status dokumen tampil.
* [ ] Status seleksi tampil jika posted.
* [ ] Catatan admin tampil jika posted.
* [ ] Data peserta lain tidak muncul.

---

# PHASE 19

# Membuat Halaman Pengumuman Peserta

## Tujuan

Menampilkan pengumuman aktif kepada peserta.

## File yang dikerjakan

* `pages/peserta/pengumuman.html`

## Fitur wajib

* Tampilkan hanya pengumuman dengan status `active`.
* Urutkan berdasarkan tanggal terbaru.
* Gunakan card yang rapi.
* Jika tidak ada pengumuman, tampilkan empty state.

## Output Phase 19

* Peserta melihat pengumuman aktif.
* Pengumuman nonaktif tidak tampil.

## Checklist Phase 19

* [ ] Pengumuman aktif tampil.
* [ ] Pengumuman nonaktif tidak tampil.
* [ ] Empty state tersedia.
* [ ] Tampilan responsif.

---

# PHASE 20

# Menerapkan Data Visibility Rules

## Tujuan

Memastikan keamanan simulasi role berjalan sesuai requirement.

## Instruksi untuk Codex

Audit seluruh halaman.

Pastikan:

### Admin

* Bisa melihat semua pendaftar.
* Bisa melihat semua peserta.
* Bisa melihat semua dokumen.
* Bisa mengubah status simulasi.

### Peserta

* Hanya melihat profil dirinya.
* Hanya melihat dokumen dirinya.
* Hanya melihat status seleksi dirinya.
* Hanya melihat pengumuman aktif.
* Tidak bisa membuka halaman admin.

## Output Phase 20

* Role guard berjalan.
* Data peserta difilter berdasarkan `peserta_id`.
* Tidak ada kebocoran data antar peserta.

## Checklist Phase 20

* [ ] Peserta tidak bisa membuka admin dashboard.
* [ ] Peserta tidak melihat data peserta lain.
* [ ] Admin bisa melihat seluruh data.
* [ ] Public user tidak bisa membuka halaman peserta.
* [ ] Public user tidak bisa membuka halaman admin.
* [ ] Unauthorized page tampil jika akses salah.

---

# PHASE 21

# Responsive Design dan UI Polish

## Tujuan

Merapikan tampilan agar modern, bersih, dan nyaman digunakan.

## Instruksi untuk Codex

Terapkan tampilan:

* Sidebar desktop.
* Mobile menu.
* Card statistik.
* Table responsive.
* Badge status.
* Modal detail.
* Toast notification.
* Empty state.
* Loading state.
* Spacing konsisten.
* Font size nyaman.
* Kontras warna baik.
* Layout public compact: hero tetap informatif tetapi tidak terlalu tinggi, form login/register ringkas, dan CTA tetap mudah ditemukan tanpa scroll berlebih.
* Layout admin compact: sidebar/topbar ringkas, padding konten lebih efisien, dan tabel/kartu memanfaatkan ruang horizontal dengan baik.
* Layout peserta compact: hero ringkas, kartu status/progress padat, dan area upload/status memanfaatkan ruang secara efisien.

## Arahan Warna

* Background: `bg-slate-50`
* Card: `bg-white`
* Primary: `blue` atau `indigo`
* Success: `green`
* Warning: `yellow`
* Danger: `red`
* Neutral: `slate`

## Output Phase 21

* Tampilan rapi di desktop.
* Tampilan rapi di tablet.
* Tampilan rapi di mobile.
* Tidak ada tabel rusak di layar kecil.
* Halaman public lebih compact tanpa kehilangan konteks pendaftaran dan akses login.
* Halaman admin lebih compact tanpa mengurangi keterbacaan.
* Halaman peserta lebih compact tanpa mengurangi kejelasan status dan langkah berikutnya.

## Checklist Phase 21

* [ ] Sidebar desktop rapi.
* [ ] Sidebar dan topbar admin compact.
* [ ] Mobile menu berfungsi.
* [ ] Table responsive.
* [ ] Hero, CTA, dan form public efisien.
* [ ] Padding card dan tabel admin efisien.
* [ ] Padding card, hero, dan area progress peserta efisien.
* [ ] Card konsisten.
* [ ] Badge konsisten.
* [ ] Toast terlihat.
* [ ] Modal responsive.
* [ ] Empty state tersedia.

---

# PHASE 22

# Membuat README

## Tujuan

Membuat dokumentasi cara menjalankan aplikasi.

## File yang dikerjakan

* `README.md`

## Isi README wajib

1. Nama aplikasi.
2. Deskripsi aplikasi.
3. Stack teknologi.
4. Struktur folder.
5. Cara menjalankan lokal.
6. Akun dummy.
7. Catatan front-end only.
8. Batasan aplikasi.
9. Rencana pengembangan backend.

## Cara menjalankan lokal

Tulis dua opsi:

### Opsi 1: VS Code Live Server

```text
Klik kanan index.html > Open with Live Server
```

### Opsi 2: Python Local Server

```bash
python -m http.server 5500
```

Buka browser:

```text
http://localhost:5500
```

## Akun Dummy

Admin:

```text
Email: admin@baja.test
Password: 123456
```

Peserta:

```text
Email: andi@baja.test
Password: 123456
```

```text
Email: siti@baja.test
Password: 123456
```

## Output Phase 22

* README lengkap.
* Developer lain dapat menjalankan aplikasi dengan mudah.

## Checklist Phase 22

* [ ] README tersedia.
* [ ] Cara menjalankan jelas.
* [ ] Akun dummy tersedia.
* [ ] Stack teknologi tertulis.
* [ ] Catatan front-end only tertulis.

---

# PHASE 23

# Testing Manual

## Tujuan

Memastikan aplikasi berjalan sesuai requirement.

## Skenario Testing

### Test Public User

1. Buka aplikasi.
2. Pastikan halaman home tampil.
3. Buka halaman daftar.
4. Saat pendaftaran aktif, submit form kosong.
5. Pastikan validasi muncul.
6. Isi form valid.
7. Submit.
8. Pastikan toast sukses muncul.
9. Saat admin menonaktifkan pendaftaran, pastikan form daftar terkunci dan tidak dapat disubmit.

### Test Login Admin

1. Login dengan `admin@baja.test`.
2. Password `123456`.
3. Pastikan masuk dashboard admin.
4. Pastikan menu admin tampil.
5. Buka semua menu admin.
6. Pastikan data tampil.
7. Buka Data Pendaftar dan pastikan tombol aktif/nonaktif pendaftaran bekerja.

### Test Login Peserta

1. Login dengan `andi@baja.test`.
2. Password `123456`.
3. Pastikan masuk dashboard peserta.
4. Pastikan menu peserta tampil.
5. Pastikan tidak ada menu admin.
6. Pastikan hanya data Andi yang muncul.

### Test Role Guard

1. Login sebagai peserta.
2. Coba akses halaman admin.
3. Pastikan unauthorized tampil.

### Test Posting Rules

1. Login sebagai admin.
2. Buka status seleksi.
3. Pastikan ada status belum diposting.
4. Login sebagai peserta.
5. Pastikan hasil belum tampil jika `is_posted = false`.
6. Ubah simulasi menjadi posted.
7. Pastikan hasil tampil ke peserta.

## Output Phase 23

* Aplikasi lolos testing manual.
* Bug dasar diperbaiki.

## Checklist Phase 23

* [ ] Public flow berhasil.
* [ ] Admin login berhasil.
* [ ] Peserta login berhasil.
* [ ] Role guard berhasil.
* [ ] Posting rule berhasil.
* [ ] Responsive layout berhasil.
* [ ] Tidak ada error console besar.

---

# PHASE 24

# Final Review dan Cleanup

## Tujuan

Membersihkan kode sebelum aplikasi dianggap selesai tahap front-end.

## Instruksi untuk Codex

Lakukan review:

* Hapus kode tidak terpakai.
* Rapikan komentar.
* Pastikan nama file konsisten.
* Pastikan path fetch benar.
* Pastikan tidak ada dependency tambahan.
* Pastikan tidak ada framework.
* Pastikan README sesuai kondisi aplikasi.
* Pastikan semua acceptance criteria terpenuhi.

## Output Phase 24

* Aplikasi siap digunakan sebagai prototype front-end.
* Struktur siap dikembangkan ke backend/API.

## Checklist Phase 24

* [ ] Tidak ada kode tidak terpakai.
* [ ] Tidak ada framework.
* [ ] Tidak ada dependency tambahan.
* [ ] Path file benar.
* [ ] JSON valid.
* [ ] README lengkap.
* [ ] Semua halaman bisa dibuka.
* [ ] Semua role berjalan.
* [ ] Data visibility aman.

---

# ACCEPTANCE CRITERIA FINAL

Aplikasi dinyatakan selesai tahap front-end jika:

1. Bisa dijalankan dari `index.html` melalui local server.
2. Menggunakan Tailwind CSS Play CDN.
3. Menggunakan JavaScript native.
4. Tidak menggunakan framework.
5. Tidak menggunakan build tools.
6. Menu dinamis berdasarkan role.
7. Login dummy berjalan.
8. Admin melihat seluruh data.
9. Peserta hanya melihat data dirinya sendiri.
10. Public user hanya melihat halaman public.
11. Data dummy berada di folder `/data`.
12. Minimal 10 data pendaftar tersedia.
13. Fetch API berhasil membaca JSON.
14. Form pendaftaran memiliki validasi.
15. Admin dapat mengaktifkan dan menonaktifkan pendaftaran peserta baru.
16. Form pendaftaran tidak dapat disubmit saat pendaftaran dinonaktifkan.
17. Upload berkas peserta tersedia secara simulasi.
18. Verifikasi berkas admin tersedia secara simulasi.
19. Posting hasil validasi berjalan secara simulasi.
20. Hasil validasi hanya tampil ke peserta jika sudah diposting.
21. Pengumuman aktif tampil ke peserta.
22. Layout responsif desktop, tablet, dan mobile.
23. README tersedia.
24. Tidak ada error besar di console browser.

---

# PROMPT EKSEKUSI UNTUK CODEX

Gunakan prompt berikut untuk mulai mengerjakan project:

```text
Kamu adalah coding agent untuk membangun aplikasi Pendaftaran Beasiswa BAJA.

Ikuti Source of Truth / PRD dan Implementation Plan yang tersedia.

Kerjakan aplikasi secara bertahap dari Phase 1 sampai Phase 24.

Stack wajib:
- HTML responsive
- Tailwind CSS Play CDN
- JavaScript native
- Dummy database JSON lokal
- Fetch API
- LocalStorage untuk simulasi session

Larangan:
- Jangan gunakan React
- Jangan gunakan Vue
- Jangan gunakan Angular
- Jangan gunakan Svelte
- Jangan gunakan framework apa pun
- Jangan gunakan npm package
- Jangan gunakan Vite/Webpack/build tools
- Jangan buat backend

Aturan utama:
- index.html adalah pusat aplikasi
- Semua halaman dipanggil dinamis ke #mainContent
- Menu dinamis berdasarkan role user
- Role administrator dapat melihat semua data
- Role peserta hanya dapat melihat data dirinya sendiri
- Data dummy berada di folder /data
- Buat minimal 10 data dummy pendaftar
- Password dummy semua user adalah 123456
- Hasil validasi hanya tampil ke peserta jika admin sudah melakukan posting

Mulai dari Phase 1: membuat struktur project.
Setelah menyelesaikan setiap phase, lakukan self-check menggunakan checklist phase tersebut sebelum lanjut ke phase berikutnya.
```
