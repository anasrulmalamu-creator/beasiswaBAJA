# AGENTS.md

# Codex Execution Rules

# Aplikasi Pendaftaran Beasiswa BAJA

Versi: 1.0
Project: Aplikasi Pendaftaran Beasiswa BAJA
Mode: Front-End First
Executor: Codex
Stack: HTML Responsive, Tailwind CSS Play CDN, JavaScript Native

---

## 1. Purpose

File `AGENTS.md` ini adalah aturan utama untuk Codex dalam membangun aplikasi Pendaftaran Beasiswa BAJA.

Codex wajib membaca, memahami, dan mengikuti dokumen berikut sebelum menulis atau mengubah kode:

```text
docs/source-of-truth.md
docs/implementation-plan.md
docs/ui-guidelines.md
```

Ketiga dokumen tersebut adalah sumber utama dalam pengerjaan project.

Jika ada konflik instruksi, gunakan urutan prioritas berikut:

```text
1. docs/source-of-truth.md
2. docs/implementation-plan.md
3. docs/ui-guidelines.md
4. AGENTS.md
5. README.md
6. Komentar di kode
```

---

## 2. Project Identity

Nama aplikasi:

```text
Pendaftaran Beasiswa BAJA
```

Tujuan aplikasi:

```text
Membangun prototype front-end aplikasi pendaftaran beasiswa digital untuk peserta dan administrator.
```

Tahap pengerjaan saat ini:

```text
Front-End Only
```

Aplikasi harus dapat berjalan secara lokal dari komputer developer menggunakan local server sederhana.

---

## 3. Mandatory Technology Stack

Codex wajib menggunakan:

```text
HTML5 responsive
Tailwind CSS Play CDN
JavaScript native
Fetch API
LocalStorage
Dummy database JSON lokal
```

Tailwind CSS harus dipasang melalui CDN di `index.html`.

Contoh:

```html
<script src="https://cdn.tailwindcss.com"></script>
```

---

## 4. Forbidden Technology

Codex dilarang menggunakan:

```text
React
Vue
Angular
Svelte
Next.js
Nuxt
Astro
Vite
Webpack
Parcel
npm package tambahan
Node backend
Express
Laravel
Django
Database server
Supabase
Firebase
Bootstrap
jQuery
Icon library eksternal
Chart library eksternal
```

Jika fitur tertentu membutuhkan library eksternal, Codex harus membuat solusi sederhana menggunakan HTML, Tailwind CSS, dan JavaScript native.

---

## 5. Core Architecture Rules

Aplikasi wajib menggunakan arsitektur berikut:

1. `index.html` adalah pusat aplikasi.
2. Semua halaman dimuat dinamis ke dalam `#mainContent`.
3. Menu dirender dinamis berdasarkan role user.
4. Data dummy dibaca dari folder `/data`.
5. Login disimulasikan menggunakan `users.json`.
6. Session disimpan di LocalStorage.
7. Peserta hanya dapat melihat data miliknya sendiri.
8. Admin dapat melihat seluruh data.
9. Hasil validasi hanya tampil ke peserta jika sudah diposting oleh admin.
10. Upload file hanya simulasi front-end.

---

## 6. Required Project Structure

Codex harus membuat dan mempertahankan struktur folder berikut:

```text
baja-scholarship-app/
├── index.html
├── README.md
├── AGENTS.md
├── docs/
│   ├── source-of-truth.md
│   ├── implementation-plan.md
│   └── ui-guidelines.md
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

Codex tidak boleh mengubah struktur utama tanpa alasan yang kuat dan harus tetap menjaga kompatibilitas dengan dokumen PRD.

---

## 7. Required JavaScript Responsibilities

### 7.1 config.js

File ini berisi konfigurasi global aplikasi.

Harus memiliki:

```javascript
const CONFIG = {
  appName: "Pendaftaran Beasiswa BAJA",
  dataPath: "./data/",
  defaultPage: "public/home.html",
  sessionKey: "baja_current_user"
};
```

---

### 7.2 api.js

File ini bertugas membaca file JSON lokal.

Harus memiliki fungsi:

```text
getData(fileName)
getUsers()
getPeserta()
getPendaftar()
getDokumen()
getStatusSeleksi()
getStatusVerifikasiBerkas()
getPengumuman()
```

Data harus dibaca menggunakan Fetch API.

---

### 7.3 auth.js

File ini bertugas mengatur login, logout, dan session.

Harus memiliki fungsi:

```text
login(email, password)
logout()
getCurrentUser()
setCurrentUser(user)
isAuthenticated()
hasRole(role)
protectRoute(allowedRoles)
redirectAfterLogin(user)
```

Aturan login:

```text
Email dibaca dari users.json
Password dummy adalah 123456
Session disimpan di LocalStorage
Admin diarahkan ke dashboard admin
Peserta diarahkan ke dashboard peserta
Peserta pending tidak boleh login
```

---

### 7.4 menu.js

File ini bertugas membuat menu dinamis berdasarkan role.

Harus memiliki:

```text
publicMenu
adminMenu
pesertaMenu
getMenuByRole(role)
renderMenu()
setActiveMenu(pagePath)
handleMenuClick(menuItem)
```

Menu public:

```text
Beranda
Daftar
Login
```

Menu admin:

```text
Dashboard
Data Pendaftar
Validasi Peserta
Verifikasi Berkas
Status Seleksi
Pengumuman
Logout
```

Menu peserta:

```text
Dashboard
Upload Berkas
Status Pendaftaran
Pengumuman
Logout
```

---

### 7.5 router.js

File ini bertugas memuat halaman secara dinamis ke `#mainContent`.

Harus memiliki fungsi:

```text
loadPage(pagePath)
navigateTo(pagePath)
renderLayoutByRole(role)
showUnauthorizedPage()
showNotFoundPage()
initRoute()
```

Aturan routing:

```text
Public page dapat diakses tanpa login
Admin page hanya untuk administrator
Peserta page hanya untuk peserta
Jika akses salah, tampilkan unauthorized page
Jika halaman tidak ditemukan, tampilkan not found page
```

---

### 7.6 utils.js

File ini berisi fungsi bantu umum.

Harus memiliki fungsi:

```text
formatDate(dateString)
showToast(message, type)
renderBadge(status)
showLoading(targetElement)
showEmptyState(message)
validateEmail(email)
isNumeric(value)
isEightDigitBN(value)
setPageTitle(title)
openModal(content)
closeModal()
```

---

### 7.7 app.js

File ini adalah entry point aplikasi.

Tugas:

```text
Inisialisasi aplikasi
Render menu awal
Load halaman default
Memeriksa session
Mengatur event global
Menjalankan initRoute()
```

---

## 8. Role and Access Rules

### 8.1 Public User

Public user adalah pengunjung yang belum login.

Public user hanya boleh mengakses:

```text
pages/public/home.html
pages/public/register.html
pages/public/login.html
```

Public user tidak boleh mengakses:

```text
pages/admin/*
pages/peserta/*
```

---

### 8.2 Administrator

Administrator dapat mengakses:

```text
pages/admin/dashboard.html
pages/admin/pendaftar.html
pages/admin/validasi-peserta.html
pages/admin/verifikasi-berkas.html
pages/admin/status-seleksi.html
pages/admin/pengumuman.html
```

Administrator dapat melihat seluruh data:

```text
users
peserta
pendaftar
dokumen
status_seleksi
status_verifikasi_berkas
pengumuman
```

Administrator dapat mengelola status pendaftaran peserta baru melalui halaman Data Pendaftar:

```text
Aktifkan Pendaftaran
Nonaktifkan Pendaftaran
```

---

### 8.3 Peserta

Peserta dapat mengakses:

```text
pages/peserta/dashboard.html
pages/peserta/upload-berkas.html
pages/peserta/status-pendaftaran.html
pages/peserta/pengumuman.html
```

Peserta hanya boleh melihat data berdasarkan `peserta_id` miliknya.

Peserta tidak boleh melihat:

```text
Data peserta lain
Data pendaftar lain
Halaman admin
Menu admin
Status verifikasi peserta lain
Status seleksi peserta lain
```

---

## 9. Dummy Database Rules

Semua dummy data wajib berada di folder:

```text
/data
```

File wajib:

```text
users.json
peserta.json
pendaftar.json
dokumen.json
status-seleksi.json
status-verifikasi-berkas.json
pengumuman.json
```

### 9.1 Required Dummy Accounts

Admin:

```text
Email: admin@baja.test
Password: 123456
Role: administrator
```

Peserta:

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

### 9.2 Required Dummy Data

Codex wajib membuat minimal:

```text
1 admin user
2 peserta user
10 pendaftar
5 jenis dokumen per peserta
3 pengumuman
```

Jenis dokumen wajib:

```text
KTP/Kartu Pelajar
BN Orang Tua
Kartu Keluarga
Surat Keterangan Aktif Kuliah
Transkrip Nilai
```

---

## 10. Registration Rules

Halaman register wajib memiliki field:

```text
Nama Lengkap
No NIK
Email
No HP Peserta
ID Orang Tua / BN
Nama Orang Tua
Jenjang Pendidikan
Asal Sekolah/Universitas
Status Kepegawaian
Alamat Rumah
Password
Konfirmasi Password
```

Validasi wajib:

```text
Semua field wajib diisi
Email harus valid
NIK hanya angka
No HP hanya angka
ID Orang Tua / BN harus 8 digit angka
Nama orang tua wajib diisi
Password minimal 6 karakter
Konfirmasi password harus sama
```

Karena aplikasi front-end only, submit form register hanya simulasi.

Admin dapat mengaktifkan atau menonaktifkan pendaftaran peserta baru. Jika pendaftaran dinonaktifkan, halaman register harus menampilkan informasi pendaftaran ditutup, seluruh input form disabled, dan submit tidak boleh berjalan.

Setelah submit berhasil, tampilkan pesan:

```text
Pendaftaran berhasil dikirim. Silakan menunggu validasi admin.
```

---

## 11. Upload Document Rules

Upload dokumen hanya simulasi front-end.

Codex tidak boleh membuat upload ke server.

Halaman upload berkas peserta harus menampilkan input untuk:

```text
KTP/Kartu Pelajar
BN Orang Tua
Kartu Keluarga
Surat Keterangan Aktif Kuliah
Transkrip Nilai
```

Setelah file dipilih:

```text
Tampilkan nama file
Ubah status menjadi Menunggu Verifikasi
Tampilkan toast sukses
Simpan simulasi di state sementara atau LocalStorage
```

---

## 12. Verification and Posting Rules

Admin dapat memverifikasi dokumen peserta.

Status dokumen:

```text
Belum Upload
Menunggu Verifikasi
Valid
Tidak Valid
Perlu Perbaikan
```

Status seleksi:

```text
Belum Diproses
Dalam Seleksi
Lolos Administrasi
Tidak Lolos Administrasi
Diterima
Tidak Diterima
Cadangan
```

Status posting:

```text
Belum Diposting
Sudah Diposting
```

Aturan utama:

```text
Hasil validasi hanya boleh tampil di halaman peserta jika is_posted = true.
```

Jika `is_posted = false`, halaman peserta harus menampilkan pesan:

```text
Hasil validasi belum diposting oleh admin.
```

Admin harus memiliki tombol:

```text
Posting hasil ini
Posting semua hasil
```

---

## 13. UI Design Rules

Codex wajib mengikuti `docs/ui-guidelines.md`.

Karakter visual:

```text
Modern
Clean
Professional
Human
Trustworthy
Accessible
Sustainable
```

Inspirasi visual:

```text
vale.com
```

Gunakan inspirasi tersebut dalam bentuk:

```text
Corporate clean layout
Banyak whitespace
Aksen emerald/green
Nuansa sustainability dan community
Editorial landing page
Dashboard rapi
Card rounded besar
Table responsive
Badge status
```

Codex tidak boleh menyalin desain vale.com secara identik.

---

## 14. Color Rules

Gunakan Tailwind color family berikut:

```text
Primary: emerald
Secondary: sky / blue
Neutral: slate
Background: slate-50
Card: white
Success: green
Warning: amber
Danger: red
Info: blue
```

Contoh body:

```html
<body class="bg-slate-50 text-slate-800">
```

Primary button:

```html
<button class="rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200">
  Daftar Sekarang
</button>
```

---

## 15. Component Rules

Codex wajib membuat atau menerapkan komponen berikut:

```text
Public navbar
Hero section
CTA button
Sidebar admin
Sidebar/menu peserta
Mobile menu
Topbar
Statistic card
Responsive table
Search input
Filter select
Badge status
Form input
File upload card
Modal detail
Toast notification
Empty state
Loading state
Unauthorized state
Not found state
```

---

## 16. Responsive Rules

Codex wajib menggunakan pendekatan mobile-first.

Breakpoint Tailwind:

```text
sm
md
lg
xl
2xl
```

Semua tabel wajib dibungkus dengan:

```html
<div class="overflow-x-auto">
```

Sidebar desktop harus berubah menjadi drawer atau menu sederhana pada mobile.

Layout tidak boleh rusak pada layar mobile.

---

## 17. Accessibility Rules

Codex wajib memperhatikan aksesibilitas dasar:

```text
Semua input memiliki label
Tombol memiliki teks jelas
Focus ring terlihat
Kontras warna cukup
Status tidak hanya ditandai warna, tetapi juga teks
Placeholder tidak boleh menjadi satu-satunya label
Ukuran teks nyaman dibaca
```

Gunakan focus style seperti:

```html
focus:outline-none focus:ring-4 focus:ring-emerald-100
```

---

## 18. Content Language Rules

Gunakan Bahasa Indonesia yang jelas, formal, dan mudah dipahami.

Tombol menggunakan teks spesifik:

```text
Daftar Sekarang
Login
Upload Berkas
Lihat Detail
Setujui Akses
Tolak Akses
Posting Hasil
Posting Semua
Simpan Perubahan
Keluar
```

Hindari teks tombol generik seperti:

```text
Submit
OK
Click Here
Proceed
Action
```

Pesan error harus spesifik.

Contoh:

```text
Email wajib diisi.
Format email tidak valid.
ID Orang Tua / BN harus 8 digit angka.
Password minimal 6 karakter.
```

---

## 19. Phase Execution Rules

Codex wajib mengikuti urutan phase dalam:

```text
docs/implementation-plan.md
```

Urutan phase tidak boleh dilompati kecuali ada instruksi eksplisit.

Setelah menyelesaikan setiap phase, Codex harus melakukan self-check berdasarkan checklist phase tersebut.

Codex harus melaporkan hasil dalam format:

```text
Phase X selesai.
File yang dibuat/diubah:
- ...
Checklist:
- [x] ...
Catatan:
- ...
```

Jika ada masalah, Codex harus menuliskan:

```text
Issue:
- ...

Solusi:
- ...
```

---

## 20. Code Quality Rules

Codex wajib menjaga kualitas kode:

```text
Nama file konsisten
Nama fungsi jelas
Tidak membuat duplikasi berlebihan
Komentar hanya jika membantu
Tidak membuat kode mati
Tidak membuat fungsi terlalu panjang jika bisa dipisah
Gunakan const/let, bukan var
Gunakan async/await untuk fetch
Tangani error fetch
Jaga path file tetap relatif dan konsisten
```

---

## 21. State Management Rules

Karena tidak menggunakan framework, state boleh menggunakan:

```text
LocalStorage
Session object
Variabel JavaScript sederhana
Data hasil fetch dari JSON
```

LocalStorage boleh digunakan untuk simulasi:

```text
Session login
Upload file dummy
Status perubahan sementara
Pengumuman dummy sementara
Posting status sementara
```

Jangan menyimpan data sensitif asli.

---

## 22. Security Simulation Rules

Karena aplikasi front-end only:

```text
Jangan mengklaim login sudah aman
Jangan menyimpan password asli
Jangan membuat autentikasi seolah produksi
Jangan upload file sungguhan
Jangan mengirim email sungguhan
Jangan menyimpan data sensitif permanen
```

Tambahkan komentar pada kode auth:

```javascript
// Simulasi autentikasi front-end only. Jangan gunakan pola ini untuk production.
```

---

## 23. Testing Rules

Codex wajib melakukan testing manual sesuai skenario berikut.

### 23.1 Public Flow

```text
Home tampil
Register tampil
Validasi register berjalan
Login tampil
```

### 23.2 Admin Flow

```text
Login admin berhasil
Menu admin tampil
Dashboard admin tampil
Data pendaftar tampil
Tombol aktif/nonaktif pendaftaran peserta baru berjalan
Validasi peserta tampil
Verifikasi berkas tampil
Status seleksi tampil
Pengumuman tampil
Logout berhasil
```

### 23.3 Peserta Flow

```text
Login peserta berhasil
Menu peserta tampil
Dashboard peserta tampil
Upload berkas tampil
Status pendaftaran tampil
Pengumuman aktif tampil
Logout berhasil
```

### 23.4 Role Guard

```text
Peserta tidak bisa membuka halaman admin
Public user tidak bisa membuka halaman peserta
Public user tidak bisa membuka halaman admin
Admin tidak diarahkan ke halaman peserta
Unauthorized page tampil jika akses salah
```

### 23.5 Data Visibility

```text
Admin melihat semua data
Peserta hanya melihat data dirinya sendiri
Peserta tidak melihat data peserta lain
Hasil validasi hanya tampil jika is_posted = true
```

---

## 24. README Rules

Codex wajib membuat `README.md` berisi:

```text
Nama aplikasi
Deskripsi aplikasi
Stack teknologi
Struktur folder
Cara menjalankan lokal
Akun dummy
Catatan front-end only
Batasan aplikasi
Rencana pengembangan backend
```

Cara menjalankan lokal:

```text
VS Code Live Server
atau
python -m http.server 5500
```

Akun dummy wajib ditulis:

```text
Admin:
admin@baja.test / 123456

Peserta:
andi@baja.test / 123456
siti@baja.test / 123456
```

---

## 25. Git / Change Rules

Jika Codex bekerja di repository Git:

```text
Jangan menghapus file docs
Jangan menghapus AGENTS.md
Jangan mengubah requirement tanpa instruksi
Jangan commit file sementara yang tidak perlu
Jangan membuat folder node_modules
Jangan membuat package.json kecuali diminta eksplisit
```

Commit message disarankan:

```text
feat: setup baja front-end structure
feat: add dummy json database
feat: implement dynamic router and menu
feat: add admin dashboard pages
feat: add peserta dashboard pages
fix: improve role guard and data visibility
docs: add readme and usage guide
```

---

## 26. Completion Criteria

Codex dianggap selesai jika:

```text
Aplikasi berjalan dari index.html melalui local server
Tailwind CSS Play CDN aktif
JavaScript native berjalan
Tidak ada framework
Tidak ada build tools
Menu dinamis berdasarkan role berjalan
Login dummy berjalan
Admin dapat melihat seluruh data
Peserta hanya dapat melihat data dirinya sendiri
Data JSON lokal tersedia lengkap
Minimal 10 pendaftar tersedia
Form register tervalidasi
Admin dapat mengaktifkan dan menonaktifkan pendaftaran peserta baru
Form register terkunci saat pendaftaran dinonaktifkan
Upload berkas simulasi berjalan
Verifikasi admin simulasi berjalan
Posting hasil simulasi berjalan
Pengumuman aktif tampil
UI mengikuti docs/ui-guidelines.md
Layout public, admin, dan peserta compact serta efisien
Responsive di mobile, tablet, desktop
README lengkap
Tidak ada error console besar
```

---

## 27. First Instruction for Codex

Saat mulai mengerjakan project, Codex harus menjalankan instruksi berikut:

```text
Baca AGENTS.md, docs/source-of-truth.md, docs/implementation-plan.md, dan docs/ui-guidelines.md.

Gunakan dokumen tersebut sebagai sumber kebenaran utama.

Mulai dari Phase 1 pada docs/implementation-plan.md.

Jangan gunakan framework, npm package, build tools, atau backend.

Bangun aplikasi front-end only menggunakan HTML responsive, Tailwind CSS Play CDN, JavaScript native, Fetch API, LocalStorage, dan dummy database JSON lokal.

Setelah setiap phase selesai, lakukan self-check terhadap checklist phase sebelum lanjut ke phase berikutnya.
```
