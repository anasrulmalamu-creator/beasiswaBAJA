# SOURCE OF TRUTH / PRD

# Aplikasi Pendaftaran Beasiswa BAJA

Versi: 1.0
Tahap: Front-End Only
Stack: HTML Responsive, Tailwind CSS Play CDN, JavaScript Native

---

## 1. Ringkasan Produk

Aplikasi Pendaftaran Beasiswa BAJA adalah aplikasi web untuk mengelola proses pendaftaran beasiswa secara digital.

Pada tahap pertama, aplikasi hanya dibangun sebagai front-end prototype yang berjalan di komputer lokal. Semua data menggunakan database dummy lokal berbentuk file JSON di folder `/data`.

Aplikasi memiliki empat role pengguna utama: peserta, verificator, administrator, dan manager.

### 1.1 Peserta Beasiswa

Peserta adalah pengguna yang melakukan pendaftaran beasiswa dan hanya dapat melihat data miliknya sendiri.

Hak akses peserta:

* Melakukan pendaftaran akun.
* Login setelah akses disetujui admin.
* Upload dokumen persyaratan.
* Melihat status pendaftaran.
* Melihat status verifikasi berkas.
* Melihat pengumuman yang sudah diposting oleh admin.
* Tidak dapat melihat data peserta lain.
* Tidak dapat mengakses fitur administrasi.

### 1.2 Verificator

Hak akses verificator:

* Login ke halaman Verificator.
* Melihat dashboard Verificator.
* Memverifikasi berkas peserta.
* Melakukan posting hasil validasi satu per satu atau seluruh data ke halaman peserta.

### 1.3 Administrator

Administrator adalah pengguna internal yang memiliki akses penuh ke sistem.

Hak akses administrator:

* Login ke halaman Reviewer.
* Melihat dashboard.
* Melihat daftar pendaftar.
* Memvalidasi calon peserta baru.
* Menyetujui akses login peserta.
* Memverifikasi berkas peserta.
* Mengubah status pendaftaran peserta.
* Mengelola hasil validasi.
* Melakukan posting hasil validasi ke halaman peserta.
* Melakukan posting satu per satu atau posting semua data hasil validasi.
* Mengelola pengumuman.
* Melihat data audit trail.

### 1.4 Manager

Hak akses manager:

* Login ke halaman Manager.
* Melihat dashboard Manager.
* Melihat statistik utama yang sama dengan Dashboard Administrator dalam mode view only.
* Melihat daftar peserta beserta status seleksi dalam mode view only.
* Mengelola akses setiap akun dari tabel `users`: aktif/nonaktif, edit identitas/role, dan hapus akses.
* Melihat data audit trail.

---

## 2. Tujuan Tahap Front-End

Tahap pertama bertujuan membangun prototipe antarmuka aplikasi yang:

* Modern, bersih, responsif, dan mudah digunakan.
* Memiliki struktur file rapi.
* Menggunakan menu dinamis berdasarkan role pengguna.
* Memiliki halaman berbeda untuk peserta, verificator, administrator/reviewer, dan manager.
* Menggunakan dummy database lokal.
* Siap dikembangkan ke backend/API pada fase berikutnya.
* Siap menjadi dasar integrasi database, autentikasi, upload file, dan workflow pendaftaran.

---

## 3. Batasan Teknologi

Codex wajib mengikuti batasan berikut:

### 3.1 Teknologi yang Digunakan

* HTML5 responsive.
* Tailwind CSS Play CDN native.
* JavaScript native.
* File JSON lokal sebagai dummy database.
* Fetch API untuk membaca data dummy.
* LocalStorage untuk simulasi login/session.
* Struktur menu dinamis yang dipanggil dari `index.html`.

### 3.2 Teknologi yang Tidak Boleh Digunakan

* Tidak menggunakan React.
* Tidak menggunakan Vue.
* Tidak menggunakan Angular.
* Tidak menggunakan Svelte.
* Tidak menggunakan Vite.
* Tidak menggunakan Webpack.
* Tidak menggunakan npm package tambahan.
* Tidak menggunakan backend sungguhan pada tahap ini.
* Tidak menggunakan database server pada tahap ini.

---

## 4. Struktur Folder Wajib

Codex harus membuat struktur folder sebagai berikut:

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

---

## 5. Konsep Aplikasi

Halaman tambahan untuk model empat role:

* `pages/verificator/dashboard.html`
* `pages/manager/dashboard.html`
* `pages/manager/role-access.html`
* `pages/admin/audit-trail.html` (dibagikan kepada Administrator dan Manager melalui matriks akses)

Aplikasi hanya memiliki satu file utama, yaitu `index.html`.

Semua halaman lain dipanggil secara dinamis ke dalam area konten utama menggunakan JavaScript native.

Codex harus membuat sistem sederhana seperti mini-router.

Contoh area utama di `index.html`:

```html
<body>
  <div id="app">
    <aside id="sidebar"></aside>
    <main id="mainContent"></main>
  </div>
</body>
```

Menu, halaman, dan konten tidak boleh ditulis berulang secara manual di setiap halaman. Semua harus dipanggil secara dinamis.

---

## 6. Role dan Hak Akses

### 6.1 Role Administrator

Role:

```text
administrator
```

Menu admin:

* Dashboard
* Data Pendaftar
* Validasi Peserta
* Verifikasi Berkas
* Status Seleksi
* Pengumuman
* Audit Trail
* Logout

Admin dapat melihat semua data.

### 6.2 Role Verificator

Role `verificator` memiliki menu Dashboard, Verifikasi Berkas, Status Seleksi, dan Logout. Halaman Verifikasi Berkas serta Status Seleksi menggunakan halaman operasional yang sama persis dengan Administrator agar aturan, data, dan interaksi tetap konsisten. Dashboard menampilkan ringkasan Total Peserta, Dalam Proses, Sudah Diposting, Diterima, serta tabel status seleksi terbaru. Verificator tidak boleh mengakses Data Pendaftar, Validasi Peserta, Pengumuman Admin, pengelolaan role, atau data peserta di luar kebutuhan verifikasi.

### 6.3 Role Manager

Role `manager` memiliki menu Dashboard, Kelola Role, Audit Trail, dan Logout. Dashboard menampilkan delapan Statistik Utama yang sama dengan Administrator serta tabel peserta dan status seleksi, seluruhnya view only. Kelola Role bersumber dari tabel `users` dan menyediakan aktif/nonaktif, edit, serta hapus akses. Data diurutkan Manager, Administrator, Verificator, lalu Peserta. Manager tidak memperoleh kontrol mutasi pada status seleksi.

Kontrak API Manager:

* `GET /api/dashboard/manager` mengembalikan objek `statistics` dan daftar `participants` tanpa operasi mutasi.
* `GET /api/users` membaca daftar akun dari tabel `users`.
* `PATCH /api/users/:id` mengubah nama, email, role, atau status akses.
* `DELETE /api/users/:id` menghapus akses jika tidak terikat aturan referensial dan bukan akun Manager yang sedang login.
* Seluruh endpoint tersebut hanya dapat diakses role `manager` dan setiap mutasi wajib menghasilkan audit trail.

### 6.4 Role Peserta

Role:

```text
peserta
```

Menu peserta:

* Dashboard
* Upload Berkas
* Status Pendaftaran
* Pengumuman
* Logout

Peserta hanya dapat melihat data miliknya sendiri berdasarkan `user_id` atau `peserta_id`.

### 6.5 Public User

### 6.6 Validasi Role Saat Login

Form login wajib memiliki pilihan Role Akses. Login hanya berhasil jika email/password valid, role yang dipilih sama dengan role akun dari API, dan role tersebut aktif. Ketidaksesuaian role menampilkan pesan spesifik dan tidak membuat session.

Menu public:

* Beranda
* Daftar Beasiswa
* Login

Public user hanya dapat membuka halaman home, register, dan login.

---

## 7. Flow Utama Aplikasi

### 7.1 Flow Pendaftaran Peserta Baru

1. Calon peserta membuka halaman pendaftaran BAJA.
2. Sistem memeriksa status pendaftaran peserta baru yang dikelola admin.
3. Jika pendaftaran aktif, calon peserta mengisi form pendaftaran.
4. Jika pendaftaran nonaktif, form pendaftaran tampil dalam kondisi terkunci dan calon peserta tidak dapat mengirim data baru.
5. Data yang wajib diisi:

   * Nama Lengkap
   * No NIK
   * Email
   * No HP Peserta
   * ID Orang Tua / BN
   * Nama Orang Tua
   * Jenjang Pendidikan
   * Asal Sekolah/Universitas
   * Status Kepegawaian
   * Alamat Rumah
   * Password
6. Format ID Orang Tua / BN wajib 8 digit angka.
7. Peserta klik tombol submit.
8. Sistem menampilkan notifikasi bahwa pendaftaran berhasil dikirim.
9. Status awal pendaftar adalah:

```text
Menunggu Validasi Admin
```

10. Peserta belum dapat login sampai admin menyetujui akses.

---

### 7.2 Flow Validasi Admin

1. Admin login.
2. Admin membuka menu Validasi Peserta.
3. Admin melihat daftar calon peserta baru.
4. Admin mengecek data calon peserta.
5. Admin dapat memilih:

   * Setujui akses
   * Tolak akses
6. Jika disetujui, status peserta berubah menjadi:

```text
Akses Disetujui
```

7. Pada tahap front-end, sistem cukup menampilkan simulasi pesan:

```text
Email persetujuan akses berhasil dikirim ke peserta.
```

Tidak perlu integrasi email sungguhan.

---

### 7.3 Flow Login

Halaman login menggunakan email dan password.

Untuk tahap front-end:

* Password dummy default adalah `123456`.
* Validasi dilakukan dari file `users.json`.
* Session disimpan sementara di LocalStorage.

Contoh session:

```json
{
  "isLoggedIn": true,
  "userId": 2,
  "role": "peserta",
  "name": "Andi Saputra",
  "email": "andi@email.test"
}
```

Jika role adalah `administrator`, user diarahkan ke dashboard admin.

Jika role adalah `peserta`, user diarahkan ke dashboard peserta.

---

### 7.4 Flow Upload Berkas Peserta

Setelah akses peserta disetujui, peserta dapat login dan upload berkas.

Dokumen yang harus tersedia di halaman upload:

* Scan/foto KTP/Kartu Pelajar
* Scan/foto BN Orang Tua
* Scan/foto KK
* Scan/foto Surat Keterangan Aktif Kuliah
* Scan/foto Transkrip Nilai
* Scan/foto Akreditasi Sekolah/Universitas
* Copy/Screenshot Nomor Rekening Bank pribadi
* Surat keterangan aktif bekerja atau surat keterangan pensiun

Pada tahap front-end:

* Upload file hanya simulasi.
* File tidak benar-benar dikirim ke server.
* Setelah memilih file, tampilkan nama file.
* Status dokumen berubah menjadi:

```text
Menunggu Verifikasi
```

---

### 7.5 Flow Verifikasi Berkas oleh Admin

1. Admin membuka menu Verifikasi Berkas.
2. Admin melihat daftar peserta dan kelengkapan dokumen.
3. Admin dapat memberi status pada setiap dokumen:

   * Belum Upload
   * Menunggu Verifikasi
   * Valid
   * Tidak Valid
   * Perlu Perbaikan
4. Admin dapat memberi catatan verifikasi.
5. Hasil validasi belum langsung tampil ke peserta sebelum admin melakukan posting.

---

### 7.6 Flow Posting Hasil Validasi

Admin dapat melakukan posting hasil validasi dengan dua pilihan:

1. Posting satu per satu.
2. Posting keseluruhan data hasil validasi.

Jika hasil sudah diposting, peserta dapat melihat status validasi di halaman peserta.

Jika belum diposting, peserta hanya melihat informasi:

```text
Hasil validasi belum diposting oleh admin.
```

---

## 8. Halaman Aplikasi

## 8.1 Halaman Public

### 8.1.1 Beranda

Tujuan:

* Menjelaskan aplikasi pendaftaran beasiswa BAJA.
* Menampilkan tombol daftar.
* Menampilkan tombol login.
* Menampilkan ringkasan alur pendaftaran.

Komponen:

* Hero section.
* Informasi singkat beasiswa.
* Step pendaftaran.
* CTA daftar sekarang.
* CTA login.

---

### 8.1.2 Halaman Pendaftaran

Field form:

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

Validasi front-end:

* Semua field wajib diisi.
* Email harus valid.
* NIK hanya angka.
* No HP hanya angka.
* ID Orang Tua / BN harus 8 digit angka.
* Nama orang tua wajib diisi.
* IPK wajib berupa angka pada rentang 0,00 sampai 4,00 dengan maksimal dua angka desimal.
* Password minimal 6 karakter.
* Password dan konfirmasi password harus sama.

Output setelah submit:

* Tampilkan notifikasi sukses.
* Simpan simulasi data ke state sementara.
* Tidak perlu menyimpan permanen ke JSON karena browser tidak dapat menulis langsung ke file lokal tanpa backend.
* Jika pendaftaran peserta baru dinonaktifkan oleh admin, tampilkan pesan bahwa pendaftaran ditutup, disable seluruh input, dan cegah submit.

---

### 8.1.3 Halaman Login

Field:

* Email
* Password

Aturan:

* Password dummy adalah `123456`.
* Login peserta hanya berhasil jika status akses sudah disetujui.
* Login admin langsung diarahkan ke dashboard admin.

---

## 8.2 Halaman Administrator

### 8.2.1 Dashboard Admin

Menampilkan ringkasan:

* Total pendaftar.
* Pendaftar menunggu validasi.
* Peserta akses disetujui.
* Dokumen menunggu verifikasi.
* Dokumen valid.
* Dokumen perlu perbaikan.
* Hasil belum diposting.
* Pengumuman aktif.

Komponen:

* Statistik card.
* Tabel pendaftar terbaru.
* Grafik sederhana menggunakan HTML/CSS.
* Quick action.

---

### 8.2.2 Data Pendaftar

Fitur:

* Tabel seluruh pendaftar.
* Kontrol aktif/nonaktif pendaftaran peserta baru.
* Search berdasarkan nama, email, NIK.
* Filter status.
* Detail pendaftar.
* Badge status.

Kolom tabel:

* Nama
* NIK
* Email
* No HP
* Nama Orang Tua
* Jenjang Pendidikan
* Asal Sekolah/Universitas
* Status Akses
* Status Seleksi
* Aksi

---

### 8.2.3 Validasi Peserta

Fitur:

* Melihat calon peserta baru.
* Setujui akses.
* Tolak akses.
* Catatan admin.
* Simulasi kirim email persetujuan.
* Card menunggu validasi disusun compact dalam tiga kolom pada layar lebar.
* Setiap keputusan dicatat pada audit trail dengan pelaku, waktu, status sebelum/sesudah, dan catatan.

Status validasi:

* Menunggu Validasi Admin
* Akses Disetujui
* Akses Ditolak

---

### 8.2.4 Verifikasi Berkas

Fitur:

* Melihat dokumen peserta.
* Verifikasi per dokumen.
* Beri catatan.
* Tandai dokumen valid.
* Tandai dokumen tidak valid.
* Tandai dokumen perlu perbaikan.
* Daftar peserta menampilkan ID Pendaftar dan menggunakan card compact tiga kolom pada layar lebar.
* Setiap penyimpanan verifikasi dokumen dicatat pada audit trail dengan pelaku, waktu, objek, nilai sebelum/sesudah, dan catatan.

Audit trail prototype disimpan di LocalStorage dengan key `baja_audit_trails` dan dibatasi 500 entri. Implementasi backend wajib menyimpan catatan permanen pada tabel `audit_trails`; audit bersifat append-only dan tidak boleh ditimpa oleh perubahan verifikasi berikutnya.

Status dokumen:

* Belum Upload
* Menunggu Verifikasi
* Valid
* Tidak Valid
* Perlu Perbaikan

---

### 8.2.5 Status Seleksi

Fitur:

* Melihat status seleksi peserta.
* Mengubah status seleksi.
* Posting hasil satu per satu.
* Posting hasil keseluruhan.
* Menampilkan status posting.

Status seleksi:

* Belum Diproses
* Dalam Seleksi
* Lolos Administrasi
* Tidak Lolos Administrasi
* Diterima
* Tidak Diterima
* Cadangan

Status posting:

* Belum Diposting
* Sudah Diposting

---

### 8.2.6 Pengumuman

Fitur:

* Melihat daftar pengumuman.
* Tambah pengumuman dummy.
* Edit pengumuman dummy.
* Aktif/nonaktif pengumuman dummy.
* Tampilkan pengumuman aktif ke peserta.

Catatan:

Karena tahap ini front-end only, tambah/edit pengumuman cukup dilakukan pada state JavaScript sementara, bukan menulis permanen ke file JSON.

---

## 8.3 Halaman Peserta

### 8.3.1 Dashboard Peserta

Menampilkan:

* Nama peserta.
* Status akses.
* Status pendaftaran.
* Status upload berkas.
* Status verifikasi berkas.
* Status seleksi jika sudah diposting.
* Pengumuman terbaru.

---

### 8.3.2 Upload Berkas

Fitur:

* Upload simulasi KTP/Kartu Pelajar.
* Upload simulasi BN Orang Tua.
* Upload simulasi KK.
* Upload simulasi Surat Keterangan Aktif Kuliah.
* Upload simulasi Transkrip Nilai.
* Upload simulasi Akreditasi Sekolah/Universitas.
* Upload simulasi Nomor Rekening Bank.
* Upload simulasi Status Kepegawaian.
* Tampilkan nama file yang dipilih.
* Tampilkan status tiap dokumen.

---

### 8.3.3 Status Pendaftaran

Menampilkan:

* Data peserta.
* Status akses.
* Status dokumen.
* Status verifikasi.
* Catatan admin jika sudah diposting.
* Status seleksi jika sudah diposting.

Aturan penting:

Peserta hanya dapat melihat hasil validasi jika admin sudah melakukan posting.

---

### 8.3.4 Pengumuman Peserta

Menampilkan pengumuman aktif yang sudah dibuat oleh admin.

---

## 9. Dummy Database Lokal

Semua dummy data disimpan di folder `/data`.

### 9.1 users.json

Berisi data login.

Struktur:

```json
[
  {
    "id": 1,
    "name": "Admin BAJA",
    "email": "admin@baja.test",
    "password": "123456",
    "role": "administrator",
    "status": "active"
  },
  {
    "id": 2,
    "name": "Andi Saputra",
    "email": "andi@baja.test",
    "password": "123456",
    "role": "peserta",
    "status": "approved",
    "peserta_id": 1
  }
]
```

---

### 9.2 peserta.json

Berisi data profil peserta.

Field wajib:

* id
* user_id
* nama_lengkap
* nik
* email
* no_hp
* id_orang_tua_bn
* nama_orang_tua
* jenjang_pendidikan
* asal_sekolah_universitas
* ipk
* status_kepegawaian
* alamat
* status_akses
* tanggal_daftar

---

### 9.3 pendaftar.json

Berisi data pendaftar baru.

Field wajib:

* id
* nama_lengkap
* nik
* email
* no_hp
* id_orang_tua_bn
* nama_orang_tua
* jenjang_pendidikan
* asal_sekolah_universitas
* ipk
* status_kepegawaian
* alamat
* status_validasi_admin
* catatan_admin
* tanggal_daftar

Minimal harus berisi 10 data dummy pendaftar.

---

### 9.4 dokumen.json

Berisi dokumen peserta.

Jenis dokumen:

* ktp_kartu_pelajar
* bn_orang_tua
* kartu_keluarga
* surat_aktif_kuliah
* transkrip_nilai
* akreditasi_sekolah_universitas
* nomor_rekening_bank
* status_kepegawaian

Field wajib:

* id
* peserta_id
* jenis_dokumen
* nama_file
* status_upload
* status_verifikasi
* catatan_admin
* tanggal_upload

---

### 9.5 status-seleksi.json

Berisi status seleksi peserta.

Field wajib:

* id
* peserta_id
* status_seleksi
* catatan_admin
* is_posted
* posted_at

---

### 9.6 status-verifikasi-berkas.json

Berisi rekap status verifikasi berkas.

Field wajib:

* id
* peserta_id
* total_dokumen
* dokumen_valid
* dokumen_tidak_valid
* dokumen_perlu_perbaikan
* status_akhir_berkas
* is_posted
* posted_at

---

### 9.7 pengumuman.json

Berisi pengumuman.

Field wajib:

* id
* judul
* isi
* status
* tanggal_publish
* created_by

Status:

* active
* inactive

---

## 10. Aturan Fetch Data

Codex harus membuat file `api.js` untuk mengambil data dari JSON lokal.

Contoh fungsi:

```javascript
async function getData(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error("Gagal mengambil data: " + path);
  }
  return await response.json();
}
```

Contoh penggunaan:

```javascript
const users = await getData("./data/users.json");
const peserta = await getData("./data/peserta.json");
```

---

## 11. Aturan Login dan Session

Codex harus membuat file `auth.js`.

Fungsi minimal:

* `login(email, password)`
* `logout()`
* `getCurrentUser()`
* `isAuthenticated()`
* `hasRole(role)`
* `protectRoute(allowedRoles)`

Session disimpan di LocalStorage.

Contoh key:

```text
baja_current_user
```

---

## 12. Aturan Menu Dinamis

Codex harus membuat file `menu.js`.

Menu harus berubah berdasarkan role.

### Public Menu

```javascript
const publicMenu = [
  { label: "Beranda", page: "public/home.html" },
  { label: "Daftar", page: "public/register.html" },
  { label: "Login", page: "public/login.html" }
];
```

### Admin Menu

```javascript
const adminMenu = [
  { label: "Dashboard", page: "admin/dashboard.html" },
  { label: "Data Pendaftar", page: "admin/pendaftar.html" },
  { label: "Validasi Peserta", page: "admin/validasi-peserta.html" },
  { label: "Verifikasi Berkas", page: "admin/verifikasi-berkas.html" },
  { label: "Status Seleksi", page: "admin/status-seleksi.html" },
  { label: "Pengumuman", page: "admin/pengumuman.html" },
  { label: "Logout", action: "logout" }
];
```

### Peserta Menu

```javascript
const pesertaMenu = [
  { label: "Dashboard", page: "peserta/dashboard.html" },
  { label: "Upload Berkas", page: "peserta/upload-berkas.html" },
  { label: "Status Pendaftaran", page: "peserta/status-pendaftaran.html" },
  { label: "Pengumuman", page: "peserta/pengumuman.html" },
  { label: "Logout", action: "logout" }
];
```

---

## 13. Aturan Router

Codex harus membuat file `router.js`.

Fungsi minimal:

* `loadPage(pagePath)`
* `navigateTo(pagePath)`
* `renderLayoutByRole(role)`
* `setActiveMenu(pagePath)`
* `showNotFoundPage()`
* `showUnauthorizedPage()`

Semua halaman harus dimuat ke:

```html
<div id="mainContent"></div>
```

---

## 14. Aturan UI/UX

Desain harus memiliki karakter:

* Modern.
* Bersih.
* Profesional.
* Mudah digunakan.
* Ramah untuk peserta.
* Cocok untuk aplikasi pendidikan/beasiswa.
* Responsif untuk desktop, tablet, dan mobile.

Gunakan Tailwind CSS Play CDN.

Arahan visual:

* Background utama: slate/gray lembut.
* Card putih dengan shadow ringan.
* Tombol utama biru.
* Status sukses hijau.
* Status peringatan kuning.
* Status bahaya merah.
* Status proses biru/indigo.
* Sidebar desktop.
* Bottom navigation atau collapsible menu untuk mobile.
* Table responsive dengan horizontal scroll di mobile.

---

## 15. Komponen UI Wajib

Codex harus membuat komponen berikut:

### 15.1 Card Statistik

Digunakan di dashboard admin dan peserta.

### 15.2 Table Responsive

Digunakan untuk:

* Data pendaftar.
* Validasi peserta.
* Verifikasi berkas.
* Status seleksi.
* Pengumuman.

### 15.3 Badge Status

Contoh warna:

* Hijau: Valid, Diterima, Sudah Diposting.
* Kuning: Menunggu, Dalam Seleksi.
* Merah: Ditolak, Tidak Valid, Tidak Diterima.
* Biru: Diproses.
* Abu-abu: Belum Upload, Belum Diposting.

### 15.4 Modal Detail

Digunakan untuk melihat detail peserta dan dokumen.

### 15.5 Empty State

Digunakan jika data kosong.

### 15.6 Toast Notification

Digunakan setelah submit, login, logout, validasi, dan posting.

---

## 16. Validasi Form

### 16.1 Form Register

Aturan:

* Nama lengkap wajib diisi.
* NIK wajib angka.
* Email wajib valid.
* No HP wajib angka.
* ID Orang Tua / BN wajib 8 digit angka.
* Nama orang tua wajib diisi.
* Jenjang pendidikan wajib dipilih.
* Asal sekolah/universitas wajib diisi.
* IPK wajib diisi dan harus berada pada rentang 0,00 sampai 4,00.
* Alamat wajib diisi.
* Password minimal 6 karakter.
* Konfirmasi password harus sama.

### 16.2 Form Login

Aturan:

* Email wajib diisi.
* Password wajib diisi.
* Password dummy default: `123456`.

### 16.3 Form Upload Berkas

Aturan:

* File boleh berupa simulasi.
* Tampilkan nama file setelah dipilih.
* Tampilkan status upload secara visual.

---

## 17. Aturan Keamanan Simulasi

Karena tahap ini hanya front-end:

* Jangan menyimpan password asli.
* Password dummy hanya untuk simulasi.
* Jangan membuat autentikasi seolah-olah aman.
* Tambahkan komentar di kode bahwa login hanya simulasi.
* Jangan menyimpan file upload sungguhan.
* Jangan menyimpan data sensitif permanen di browser.

---

## 18. Data Visibility Rules

Aturan paling penting:

### Admin

Admin dapat melihat semua data.

### Peserta

Peserta hanya dapat melihat:

* Profil dirinya sendiri.
* Dokumen miliknya sendiri.
* Status verifikasi miliknya sendiri.
* Status seleksi miliknya sendiri.
* Pengumuman aktif.

Peserta tidak boleh melihat:

* Data peserta lain.
* Menu admin.
* Halaman admin.
* Data verifikasi peserta lain.
* Data seleksi peserta lain.

---

## 19. Posting Rules

Hasil validasi/verifikasi hanya boleh tampil di halaman peserta jika `is_posted` bernilai `true`.

Jika `is_posted` bernilai `false`, tampilkan:

```text
Hasil validasi belum diposting oleh admin.
```

Admin harus memiliki tombol:

* Posting hasil peserta ini.
* Posting semua hasil validasi.

---

## 20. Acceptance Criteria

Codex dianggap berhasil jika aplikasi memenuhi kriteria berikut:

1. Aplikasi dapat dibuka dari `index.html`.
2. Tailwind CSS digunakan melalui Play CDN.
3. Tidak ada framework front-end.
4. Tidak ada build tools.
5. Menu dipanggil secara dinamis dari JavaScript.
6. Konten halaman dimuat secara dinamis ke `mainContent`.
7. Login dummy berhasil untuk admin dan peserta.
8. Role admin melihat menu admin.
9. Role peserta melihat menu peserta.
10. Public user hanya melihat menu public.
11. Admin dapat melihat seluruh data dummy.
12. Peserta hanya melihat data dirinya sendiri.
13. Terdapat minimal 10 data dummy pendaftar.
14. Dummy database disimpan di folder `/data`.
15. Data dummy dibaca menggunakan Fetch API.
16. Halaman pendaftaran memiliki validasi form.
17. Admin dapat mengaktifkan dan menonaktifkan pendaftaran peserta baru.
18. Halaman register tidak dapat disubmit saat pendaftaran dinonaktifkan.
19. Halaman upload berkas tersedia untuk peserta.
20. Halaman verifikasi berkas tersedia untuk admin.
21. Hasil validasi hanya tampil ke peserta jika sudah diposting.
22. Layout responsif di desktop, tablet, dan mobile.
23. Struktur folder sesuai source of truth.
24. Kode diberi komentar seperlunya.
25. README menjelaskan cara menjalankan aplikasi lokal.

---

## 21. Cara Menjalankan Lokal

Karena Fetch API tidak selalu berjalan baik jika file dibuka langsung dengan `file://`, jalankan aplikasi menggunakan local server sederhana.

Pilihan 1 menggunakan VS Code Live Server:

```text
Klik kanan index.html > Open with Live Server
```

Pilihan 2 menggunakan Python:

```bash
python -m http.server 5500
```

Lalu buka:

```text
http://localhost:5500
```

---

## 22. Instruksi Eksekusi untuk Codex

Codex harus mengikuti urutan kerja berikut:

### Phase 1: Setup Struktur Project

* Buat struktur folder sesuai PRD.
* Buat `index.html`.
* Tambahkan Tailwind CSS Play CDN.
* Buat container utama `sidebar`, `topbar`, dan `mainContent`.

### Phase 2: Dummy Database

* Buat semua file JSON di folder `/data`.
* Buat minimal 10 data dummy pendaftar.
* Buat user admin.
* Buat minimal beberapa user peserta.
* Pastikan relasi data menggunakan `id`, `user_id`, dan `peserta_id`.

### Phase 3: Core JavaScript

* Buat `config.js`.
* Buat `api.js`.
* Buat `auth.js`.
* Buat `menu.js`.
* Buat `router.js`.
* Buat `utils.js`.

### Phase 4: Public Pages

* Buat home.
* Buat register.
* Buat login.
* Hubungkan login ke dummy users.

### Phase 5: Admin Pages

* Buat dashboard admin.
* Buat data pendaftar.
* Buat validasi peserta.
* Buat verifikasi berkas.
* Buat status seleksi.
* Buat pengumuman.

### Phase 6: Peserta Pages

* Buat dashboard peserta.
* Buat upload berkas.
* Buat status pendaftaran.
* Buat pengumuman peserta.

### Phase 7: Role Guard dan Visibility Rules

* Lindungi halaman admin dari peserta.
* Lindungi halaman peserta dari public user.
* Pastikan peserta hanya melihat data sendiri.
* Pastikan hasil validasi hanya muncul jika `is_posted = true`.

### Phase 8: UI Polish

* Perbaiki responsive layout.
* Tambahkan badge status.
* Tambahkan toast notification.
* Tambahkan modal detail.
* Tambahkan empty state.
* Rapikan spacing, warna, dan typography.

### Phase 9: README

Buat README yang menjelaskan:

* Deskripsi aplikasi.
* Stack teknologi.
* Cara menjalankan lokal.
* Akun dummy.
* Struktur folder.
* Catatan bahwa aplikasi masih front-end only.

---

## 23. Akun Dummy Wajib

Codex harus membuat akun berikut:

### Admin

```text
Email: admin@baja.test
Password: 123456
Role: administrator
```

### Peserta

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

---

## 24. Catatan Penting untuk Codex

* Fokus hanya pada front-end.
* Jangan membuat backend.
* Jangan menambahkan framework.
* Jangan menambahkan dependency.
* Jangan menggunakan npm.
* Jangan mengubah stack teknologi.
* Jangan membuat fitur di luar PRD.
* Gunakan dokumen ini sebagai sumber kebenaran utama.
* Jika ada konflik instruksi, ikuti dokumen ini.
* Buat kode yang mudah dikembangkan ke backend/API pada fase berikutnya.
