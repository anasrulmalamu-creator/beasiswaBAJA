PROMPTING CODEX
Eksekusi Project Aplikasi Pendaftaran Beasiswa BAJA

Versi: 1.0
Mode: Phase-by-Phase Execution
Acuan Utama: AGENTS.md

1. MASTER PROMPT UNTUK MEMULAI PROJECT

Gunakan prompt ini pertama kali saat Codex mulai mengerjakan project.

Kamu adalah Codex/coding agent yang bertugas membangun aplikasi Pendaftaran Beasiswa BAJA.

Sebelum menulis kode, baca dan pahami dokumen berikut:

1. AGENTS.md
2. docs/source-of-truth.md
3. docs/implementation-plan.md
4. docs/ui-guidelines.md

Gunakan dokumen tersebut sebagai sumber kebenaran utama.

Aturan wajib:
- Project ini adalah front-end only.
- Gunakan HTML responsive.
- Gunakan Tailwind CSS Play CDN.
- Gunakan JavaScript native.
- Gunakan Fetch API untuk membaca data JSON lokal.
- Gunakan LocalStorage untuk simulasi session login.
- Gunakan dummy database JSON di folder /data.
- index.html harus menjadi pusat aplikasi.
- Semua halaman harus dipanggil dinamis ke #mainContent.
- Menu harus dinamis berdasarkan role user.
- Role administrator dapat melihat semua data.
- Role peserta hanya dapat melihat data dirinya sendiri.
- Hasil validasi hanya tampil ke peserta jika admin sudah melakukan posting.

Larangan:
- Jangan gunakan React.
- Jangan gunakan Vue.
- Jangan gunakan Angular.
- Jangan gunakan Svelte.
- Jangan gunakan framework apa pun.
- Jangan gunakan npm package.
- Jangan gunakan Vite, Webpack, Parcel, atau build tools.
- Jangan buat backend.
- Jangan gunakan database server.
- Jangan gunakan jQuery.
- Jangan gunakan Bootstrap.
- Jangan gunakan icon library eksternal.

Cara kerja:
- Kerjakan project berdasarkan docs/implementation-plan.md.
- Mulai dari Phase 1.
- Jangan lompat phase.
- Setelah menyelesaikan satu phase, lakukan self-check berdasarkan checklist phase tersebut.
- Laporkan file yang dibuat atau diubah.
- Jika ada issue, jelaskan issue dan solusinya.
- Setelah phase selesai, berhenti dan tunggu instruksi untuk lanjut ke phase berikutnya.

Sekarang mulai dari Phase 1: Membuat Struktur Project.
2. PROMPT FORMAT WAJIB SETIAP PHASE

Gunakan format ini setiap kali meminta Codex mengerjakan phase tertentu.

Lanjutkan pengerjaan aplikasi Pendaftaran Beasiswa BAJA.

Baca kembali:
- AGENTS.md
- docs/source-of-truth.md
- docs/implementation-plan.md
- docs/ui-guidelines.md

Kerjakan hanya Phase [NAMA/ANGKA PHASE] dari docs/implementation-plan.md.

Aturan:
- Jangan mengerjakan phase lain.
- Jangan mengubah requirement.
- Jangan menambahkan framework, dependency, backend, atau build tools.
- Ikuti checklist pada phase tersebut.
- Pastikan kode tetap sesuai AGENTS.md.
- Pastikan UI tetap sesuai docs/ui-guidelines.md.
- Setelah selesai, tampilkan laporan:

Phase:
File dibuat/diubah:
Checklist:
Testing manual:
Issue jika ada:
Catatan:

Mulai kerjakan sekarang.
3. PROMPT PHASE 1
Membuat Struktur Project
Lanjutkan pengerjaan aplikasi Pendaftaran Beasiswa BAJA.

Baca:
- AGENTS.md
- docs/source-of-truth.md
- docs/implementation-plan.md
- docs/ui-guidelines.md

Kerjakan hanya Phase 1: Membuat Struktur Project.

Tugas:
1. Buat struktur folder utama project sesuai AGENTS.md.
2. Buat file:
   - index.html
   - README.md
   - AGENTS.md jika belum tersedia
3. Buat folder:
   - docs
   - assets/css
   - assets/js
   - assets/img
   - data
   - pages/public
   - pages/admin
   - pages/peserta
   - components
4. Buat file JavaScript dasar:
   - assets/js/app.js
   - assets/js/auth.js
   - assets/js/router.js
   - assets/js/menu.js
   - assets/js/api.js
   - assets/js/utils.js
   - assets/js/config.js
5. Buat file data JSON kosong atau placeholder:
   - data/users.json
   - data/peserta.json
   - data/pendaftar.json
   - data/dokumen.json
   - data/status-seleksi.json
   - data/status-verifikasi-berkas.json
   - data/pengumuman.json
6. Buat file halaman kosong atau placeholder:
   - pages/public/home.html
   - pages/public/login.html
   - pages/public/register.html
   - pages/admin/dashboard.html
   - pages/admin/pendaftar.html
   - pages/admin/validasi-peserta.html
   - pages/admin/verifikasi-berkas.html
   - pages/admin/status-seleksi.html
   - pages/admin/pengumuman.html
   - pages/peserta/dashboard.html
   - pages/peserta/upload-berkas.html
   - pages/peserta/status-pendaftaran.html
   - pages/peserta/pengumuman.html
7. Buat file komponen placeholder:
   - components/sidebar.html
   - components/topbar.html
   - components/footer.html
   - components/card.html
   - components/table.html
   - components/modal.html
   - components/empty-state.html

Larangan:
- Jangan install package.
- Jangan buat package.json.
- Jangan gunakan framework.
- Jangan buat backend.

Setelah selesai, laporkan:
- File/folder yang dibuat.
- Checklist Phase 1.
- Catatan jika ada.
4. PROMPT PHASE 2
Membuat Layout Utama index.html
Kerjakan hanya Phase 2: Membuat Layout Utama di index.html.

Tugas:
1. Isi index.html sebagai pusat aplikasi.
2. Pasang Tailwind CSS Play CDN.
3. Hubungkan assets/css/custom.css.
4. Buat layout utama dengan:
   - #app
   - #sidebar
   - #topbar
   - #mainContent
   - #footer
   - #toastContainer
   - #modalContainer
5. Panggil script JavaScript dengan urutan:
   - config.js
   - api.js
   - utils.js
   - auth.js
   - menu.js
   - router.js
   - app.js
6. Pastikan tidak ada framework atau dependency tambahan.
7. Buat tampilan dasar responsive menggunakan Tailwind.

Setelah selesai, lakukan self-check:
- Tailwind CDN aktif.
- Semua container utama tersedia.
- Semua script terpanggil.
- Tidak ada framework.
- Tidak ada build tools.

Laporkan hasil Phase 2.
5. PROMPT PHASE 3
Membuat Dummy Database Lokal
Kerjakan hanya Phase 3: Membuat Dummy Database Lokal.

Tugas:
1. Isi semua file JSON di folder /data.
2. Buat users.json dengan minimal:
   - 1 administrator
   - 2 peserta
3. Akun wajib:
   - admin@baja.test / 123456 / administrator
   - andi@baja.test / 123456 / peserta
   - siti@baja.test / 123456 / peserta
4. Buat peserta.json dengan relasi user_id dan peserta_id yang konsisten.
5. Buat pendaftar.json dengan minimal 10 data pendaftar.
6. Buat dokumen.json dengan dokumen wajib:
   - KTP/Kartu Pelajar
   - BN Orang Tua
   - Kartu Keluarga
   - Surat Keterangan Aktif Kuliah
   - Transkrip Nilai
7. Buat status-seleksi.json.
8. Buat status-verifikasi-berkas.json.
9. Buat pengumuman.json minimal 3 data.
10. Pastikan semua JSON valid dan bisa dibaca Fetch API.

Aturan:
- Password dummy semua user adalah 123456.
- Gunakan status yang sesuai dengan AGENTS.md.
- Relasi data harus memakai id, user_id, dan peserta_id secara konsisten.
- Jangan membuat database server.

Setelah selesai, laporkan:
- File data yang diisi.
- Jumlah data tiap file.
- Relasi penting.
- Checklist Phase 3.
6. PROMPT PHASE 4
Core Configuration dan API Helper
Kerjakan hanya Phase 4: Membuat Core Configuration dan API Helper.

File yang dikerjakan:
- assets/js/config.js
- assets/js/api.js

Tugas config.js:
1. Buat CONFIG global dengan:
   - appName
   - dataPath
   - defaultPage
   - sessionKey

Tugas api.js:
1. Buat fungsi getData(fileName) menggunakan Fetch API.
2. Tambahkan error handling jika fetch gagal.
3. Buat fungsi:
   - getUsers()
   - getPeserta()
   - getPendaftar()
   - getDokumen()
   - getStatusSeleksi()
   - getStatusVerifikasiBerkas()
   - getPengumuman()
4. Pastikan path data mengacu ke CONFIG.dataPath.

Aturan:
- Gunakan JavaScript native.
- Gunakan async/await.
- Jangan gunakan library.
- Jangan gunakan backend.

Setelah selesai, laporkan:
- Fungsi yang dibuat.
- Cara kerja fetch.
- Checklist Phase 4.
7. PROMPT PHASE 5
Utility Functions
Kerjakan hanya Phase 5: Membuat Utility Functions.

File yang dikerjakan:
- assets/js/utils.js

Buat fungsi:
1. formatDate(dateString)
2. showToast(message, type)
3. renderBadge(status)
4. showLoading(targetElement)
5. showEmptyState(message)
6. validateEmail(email)
7. isNumeric(value)
8. isEightDigitBN(value)
9. setPageTitle(title)
10. openModal(content)
11. closeModal()

Aturan badge:
- Hijau untuk Valid, Diterima, Sudah Diposting, Akses Disetujui.
- Kuning untuk Menunggu, Dalam Seleksi, Perlu Perbaikan.
- Merah untuk Ditolak, Tidak Valid, Tidak Diterima.
- Biru untuk Diproses, Lolos Administrasi.
- Abu-abu untuk Belum Upload, Belum Diposting, Belum Diproses.

Aturan UI:
- Toast menggunakan Tailwind.
- Modal menggunakan Tailwind.
- Empty state menggunakan Tailwind.
- Tidak menggunakan library eksternal.

Setelah selesai, laporkan:
- Fungsi yang dibuat.
- Contoh status badge yang didukung.
- Checklist Phase 5.
8. PROMPT PHASE 6
Sistem Auth dan Session
Kerjakan hanya Phase 6: Membuat Sistem Auth dan Session.

File yang dikerjakan:
- assets/js/auth.js

Buat fungsi:
1. login(email, password)
2. logout()
3. getCurrentUser()
4. setCurrentUser(user)
5. isAuthenticated()
6. hasRole(role)
7. protectRoute(allowedRoles)
8. redirectAfterLogin(user)

Aturan login:
- Data user dibaca dari users.json melalui getUsers().
- Password dummy adalah 123456.
- Session disimpan di LocalStorage dengan key CONFIG.sessionKey.
- Admin diarahkan ke pages/admin/dashboard.html.
- Peserta diarahkan ke pages/peserta/dashboard.html.
- Peserta yang belum approved tidak boleh login.
- Jika login gagal, tampilkan toast error.
- Jika logout, hapus session dan kembali ke public/home.html.

Tambahkan komentar:
"Simulasi autentikasi front-end only. Jangan gunakan pola ini untuk production."

Setelah selesai, lakukan testing manual:
- Login admin.
- Login peserta approved.
- Login salah.
- Logout.

Laporkan hasil Phase 6.
9. PROMPT PHASE 7
Menu Dinamis Berdasarkan Role
Kerjakan hanya Phase 7: Membuat Menu Dinamis Berdasarkan Role.

File yang dikerjakan:
- assets/js/menu.js

Tugas:
1. Buat publicMenu.
2. Buat adminMenu.
3. Buat pesertaMenu.
4. Buat fungsi getMenuByRole(role).
5. Buat fungsi renderMenu().
6. Buat fungsi setActiveMenu(pagePath).
7. Buat fungsi handleMenuClick(menuItem).

Menu public:
- Beranda
- Daftar
- Login

Menu admin:
- Dashboard
- Data Pendaftar
- Validasi Peserta
- Verifikasi Berkas
- Status Seleksi
- Pengumuman
- Logout

Menu peserta:
- Dashboard
- Upload Berkas
- Status Pendaftaran
- Pengumuman
- Logout

Aturan UI:
- Gunakan sidebar pada desktop.
- Gunakan mobile menu/drawer sederhana pada mobile.
- Gunakan warna emerald/slate sesuai docs/ui-guidelines.md.
- Active menu harus terlihat jelas.

Setelah selesai, laporkan:
- Struktur menu.
- Fungsi yang dibuat.
- Checklist Phase 7.
10. PROMPT PHASE 8
Router Dinamis
Kerjakan hanya Phase 8: Membuat Router Dinamis.

File yang dikerjakan:
- assets/js/router.js

Buat fungsi:
1. loadPage(pagePath)
2. navigateTo(pagePath)
3. renderLayoutByRole(role)
4. showUnauthorizedPage()
5. showNotFoundPage()
6. initRoute()

Aturan routing:
- Semua halaman dimuat ke #mainContent.
- Public page dapat diakses tanpa login.
- Admin page hanya untuk role administrator.
- Peserta page hanya untuk role peserta.
- Jika akses tidak sesuai, tampilkan unauthorized page.
- Jika page tidak ditemukan, tampilkan not found page.
- Setelah page dimuat, update active menu.
- Setelah page dimuat, jalankan handler halaman jika tersedia.

Aturan:
- Gunakan Fetch API untuk mengambil file HTML halaman.
- Jangan menggunakan framework router.
- Jangan reload penuh kecuali diperlukan.

Setelah selesai, lakukan testing:
- Buka home.
- Buka login.
- Login admin lalu buka admin page.
- Login peserta lalu buka peserta page.
- Coba akses admin sebagai peserta.

Laporkan hasil Phase 8.
11. PROMPT PHASE 9
Halaman Public
Kerjakan hanya Phase 9: Membuat Halaman Public.

File yang dikerjakan:
- pages/public/home.html
- pages/public/register.html
- pages/public/login.html
- Jika perlu, tambahkan handler di app.js atau file JS terkait tanpa merusak phase sebelumnya.

Tugas home.html:
- Buat hero section modern.
- Tambahkan CTA Daftar Sekarang dan Login.
- Tambahkan alur pendaftaran:
  1. Daftar Akun
  2. Validasi Admin
  3. Upload Berkas
  4. Verifikasi Berkas
  5. Pantau Hasil
- Tambahkan daftar dokumen yang dibutuhkan.
- Gunakan gaya visual sesuai docs/ui-guidelines.md dan inspirasi vale.com.

Tugas register.html:
- Buat form:
  - Nama Lengkap
  - No NIK
  - Email
  - No HP Peserta
  - ID Orang Tua / BN
  - Nama Orang Tua
  - Asal Sekolah/Universitas
  - Alamat Rumah
  - Password
  - Konfirmasi Password
- Tambahkan validasi front-end:
  - Semua field wajib
  - Email valid
  - NIK angka
  - No HP angka
  - BN 8 digit angka
  - Password minimal 6 karakter
  - Konfirmasi password sama
- Submit hanya simulasi.
- Tampilkan toast sukses.

Tugas login.html:
- Buat form login email dan password.
- Hubungkan dengan fungsi login(email, password).
- Tampilkan akun dummy development:
  - admin@baja.test / 123456
  - andi@baja.test / 123456

Setelah selesai, testing:
- Home tampil.
- Register validasi berjalan.
- Login admin berjalan.
- Login peserta berjalan.

Laporkan hasil Phase 9.
12. PROMPT PHASE 10
Dashboard Admin
Kerjakan hanya Phase 10: Membuat Halaman Admin Dashboard.

File yang dikerjakan:
- pages/admin/dashboard.html
- Tambahkan handler JS jika diperlukan.

Tugas:
1. Buat page heading Dashboard Admin.
2. Buat statistik card:
   - Total pendaftar
   - Menunggu validasi
   - Akses disetujui
   - Dokumen menunggu verifikasi
   - Dokumen valid
   - Perlu perbaikan
   - Hasil belum diposting
   - Pengumuman aktif
3. Hitung statistik dari data JSON.
4. Buat tabel pendaftar terbaru.
5. Buat quick action ke:
   - Data Pendaftar
   - Validasi Peserta
   - Verifikasi Berkas
   - Status Seleksi
6. Buat grafik sederhana menggunakan HTML/CSS saja.
7. Gunakan UI modern sesuai ui-guidelines.

Aturan:
- Jangan gunakan chart library.
- Jangan gunakan framework.
- Semua data dibaca dari JSON.

Setelah selesai, laporkan:
- Statistik yang dibuat.
- Data yang dipakai.
- Checklist Phase 10.
13. PROMPT PHASE 11
Data Pendaftar Admin
Kerjakan hanya Phase 11: Membuat Halaman Data Pendaftar.

File yang dikerjakan:
- pages/admin/pendaftar.html
- Tambahkan handler JS jika diperlukan.

Tugas:
1. Tampilkan seluruh data pendaftar dari pendaftar.json.
2. Buat table responsive.
3. Buat search berdasarkan:
   - nama
   - NIK
   - email
4. Buat filter berdasarkan status validasi.
5. Buat badge status.
6. Buat tombol detail.
7. Tampilkan detail pendaftar di modal.

Kolom tabel:
- Nama
- NIK
- Email
- No HP
- Asal Sekolah/Universitas
- Status Validasi
- Tanggal Daftar
- Aksi

Aturan:
- Admin dapat melihat semua data pendaftar.
- Gunakan Tailwind.
- Tabel harus responsive.

Setelah selesai, testing:
- Search bekerja.
- Filter bekerja.
- Modal detail tampil.
- Badge tampil.

Laporkan hasil Phase 11.
14. PROMPT PHASE 12
Validasi Peserta Admin
Kerjakan hanya Phase 12: Membuat Halaman Validasi Peserta.

File yang dikerjakan:
- pages/admin/validasi-peserta.html

Tugas:
1. Tampilkan daftar peserta/calon peserta yang menunggu validasi.
2. Buat tombol Setujui Akses.
3. Buat tombol Tolak Akses.
4. Buat field catatan admin.
5. Jika Setujui Akses diklik:
   - Ubah status di state sementara atau LocalStorage.
   - Tampilkan toast:
     "Akses peserta disetujui. Simulasi email persetujuan telah dikirim."
6. Jika Tolak Akses diklik:
   - Ubah status di state sementara atau LocalStorage.
   - Tampilkan toast:
     "Akses peserta ditolak."
7. Tambahkan modal detail peserta jika diperlukan.

Aturan:
- Tidak perlu kirim email sungguhan.
- Tidak perlu menulis ke file JSON.
- Perubahan cukup simulasi di UI/LocalStorage.

Setelah selesai, laporkan hasil Phase 12.
15. PROMPT PHASE 13
Verifikasi Berkas Admin
Kerjakan hanya Phase 13: Membuat Halaman Verifikasi Berkas.

File yang dikerjakan:
- pages/admin/verifikasi-berkas.html

Tugas:
1. Tampilkan daftar peserta.
2. Tampilkan dokumen tiap peserta:
   - KTP/Kartu Pelajar
   - BN Orang Tua
   - Kartu Keluarga
   - Surat Keterangan Aktif Kuliah
   - Transkrip Nilai
3. Tampilkan status upload dan status verifikasi.
4. Admin dapat mengubah status dokumen:
   - Belum Upload
   - Menunggu Verifikasi
   - Valid
   - Tidak Valid
   - Perlu Perbaikan
5. Admin dapat memberi catatan.
6. Buat modal/detail dokumen.
7. Tampilkan badge status.

Aturan:
- Perubahan hanya simulasi di state sementara atau LocalStorage.
- Jangan buat backend.
- Jangan upload file sungguhan.

Setelah selesai, testing:
- Dokumen tampil.
- Status bisa diubah.
- Catatan bisa diisi.
- Badge tampil.

Laporkan hasil Phase 13.
16. PROMPT PHASE 14
Status Seleksi Admin
Kerjakan hanya Phase 14: Membuat Halaman Status Seleksi Admin.

File yang dikerjakan:
- pages/admin/status-seleksi.html

Tugas:
1. Tampilkan tabel status seleksi peserta.
2. Admin dapat mengubah status seleksi:
   - Belum Diproses
   - Dalam Seleksi
   - Lolos Administrasi
   - Tidak Lolos Administrasi
   - Diterima
   - Tidak Diterima
   - Cadangan
3. Admin dapat menulis catatan admin.
4. Tampilkan status posting:
   - Belum Diposting
   - Sudah Diposting
5. Buat tombol:
   - Posting hasil ini
   - Posting semua hasil
6. Jika posting dilakukan, ubah is_posted menjadi true di state sementara atau LocalStorage.
7. Tampilkan toast sukses.

Aturan penting:
- Hasil seleksi hanya boleh tampil di halaman peserta jika is_posted = true.
- Jangan menulis permanen ke JSON.
- Jangan membuat backend.

Setelah selesai, laporkan hasil Phase 14.
17. PROMPT PHASE 15
Pengumuman Admin
Kerjakan hanya Phase 15: Membuat Halaman Pengumuman Admin.

File yang dikerjakan:
- pages/admin/pengumuman.html

Tugas:
1. Tampilkan tabel pengumuman dari pengumuman.json.
2. Buat fitur tambah pengumuman dummy.
3. Buat fitur edit pengumuman dummy.
4. Buat fitur aktif/nonaktif pengumuman.
5. Tampilkan badge active/inactive.
6. Simpan perubahan di state sementara atau LocalStorage.
7. Tampilkan toast untuk setiap aksi.

Aturan:
- Jangan menulis ke file JSON.
- Jangan membuat backend.
- Pengumuman active harus dapat tampil di halaman peserta.

Setelah selesai, laporkan hasil Phase 15.
18. PROMPT PHASE 16
Dashboard Peserta
Kerjakan hanya Phase 16: Membuat Dashboard Peserta.

File yang dikerjakan:
- pages/peserta/dashboard.html

Tugas:
1. Ambil current user dari LocalStorage.
2. Cari data peserta berdasarkan peserta_id milik current user.
3. Tampilkan:
   - Nama peserta
   - Status akses
   - Status upload berkas
   - Status verifikasi berkas
   - Status seleksi jika sudah diposting
   - Pengumuman aktif terbaru
4. Buat progress step:
   - Daftar Akun
   - Validasi Akses
   - Upload Berkas
   - Verifikasi
   - Hasil Seleksi
5. Jika hasil belum diposting, tampilkan:
   "Hasil validasi belum diposting oleh admin."

Aturan utama:
- Peserta hanya boleh melihat data dirinya sendiri.
- Jangan tampilkan data peserta lain.
- Gunakan UI sederhana dan ramah peserta.

Setelah selesai, testing:
- Login sebagai Andi.
- Pastikan hanya data Andi tampil.
- Login sebagai Siti.
- Pastikan hanya data Siti tampil.

Laporkan hasil Phase 16.
19. PROMPT PHASE 17
Upload Berkas Peserta
Kerjakan hanya Phase 17: Membuat Halaman Upload Berkas Peserta.

File yang dikerjakan:
- pages/peserta/upload-berkas.html

Tugas:
1. Ambil current user.
2. Cari peserta berdasarkan peserta_id.
3. Tampilkan upload card untuk dokumen:
   - KTP/Kartu Pelajar
   - BN Orang Tua
   - Kartu Keluarga
   - Surat Keterangan Aktif Kuliah
   - Transkrip Nilai
4. Setiap card memiliki:
   - Nama dokumen
   - Status upload
   - Input file
   - Nama file yang dipilih
   - Instruksi singkat
5. Setelah file dipilih:
   - Tampilkan nama file.
   - Ubah status menjadi Menunggu Verifikasi.
   - Simpan simulasi ke LocalStorage.
   - Tampilkan toast sukses.

Aturan:
- Tidak ada upload server.
- File tidak benar-benar dikirim.
- Peserta hanya melihat dokumen miliknya.

Setelah selesai, laporkan hasil Phase 17.
20. PROMPT PHASE 18
Status Pendaftaran Peserta
Kerjakan hanya Phase 18: Membuat Halaman Status Pendaftaran Peserta.

File yang dikerjakan:
- pages/peserta/status-pendaftaran.html

Tugas:
1. Ambil current user.
2. Cari data peserta berdasarkan peserta_id.
3. Tampilkan profil peserta:
   - Nama
   - NIK
   - Email
   - No HP
   - ID Orang Tua / BN
   - Nama Orang Tua
   - Asal Sekolah/Universitas
   - Alamat
4. Tampilkan status akses.
5. Tampilkan status dokumen.
6. Tampilkan status verifikasi berkas.
7. Tampilkan status seleksi hanya jika is_posted = true.
8. Tampilkan catatan admin hanya jika is_posted = true.
9. Jika belum diposting, tampilkan:
   "Hasil validasi belum diposting oleh admin."

Aturan:
- Peserta hanya melihat data dirinya.
- Jangan tampilkan data peserta lain.
- Hasil validasi harus mengikuti posting rule.

Setelah selesai, testing:
- Login sebagai Andi.
- Pastikan hanya data Andi tampil.
- Pastikan hasil tidak tampil jika belum posted.
- Pastikan hasil tampil jika posted.

Laporkan hasil Phase 18.

21. PROMPT PHASE 19
Pengumuman Peserta
Kerjakan hanya Phase 19: Membuat Halaman Pengumuman Peserta.

File yang dikerjakan:
- pages/peserta/pengumuman.html

Tugas:
1. Ambil data pengumuman dari pengumuman.json dan LocalStorage jika ada.
2. Tampilkan hanya pengumuman dengan status active.
3. Urutkan berdasarkan tanggal terbaru.
4. Gunakan card modern.
5. Jika tidak ada pengumuman aktif, tampilkan empty state.

Aturan:
- Pengumuman inactive tidak boleh tampil.
- Gunakan UI sesuai docs/ui-guidelines.md.

Setelah selesai, laporkan hasil Phase 19.

22. PROMPT PHASE 20
Data Visibility Rules
Kerjakan hanya Phase 20: Menerapkan Data Visibility Rules.

Tugas:
Audit seluruh halaman dan fungsi.

Pastikan:
1. Public user hanya bisa membuka halaman public.
2. Public user tidak bisa membuka halaman admin.
3. Public user tidak bisa membuka halaman peserta.
4. Admin bisa melihat semua data.
5. Admin bisa membuka semua halaman admin.
6. Peserta hanya bisa membuka halaman peserta.
7. Peserta tidak bisa membuka halaman admin.
8. Peserta hanya melihat data berdasarkan peserta_id miliknya.
9. Peserta tidak melihat data peserta lain.
10. Hasil validasi hanya tampil jika is_posted = true.
11. Unauthorized page tampil jika akses tidak sesuai.

Perbaiki jika ada kebocoran data.

Setelah selesai, laporkan:
- Area yang diaudit.
- Perbaikan yang dilakukan.
- Hasil testing role guard.
- Checklist Phase 20.

23. PROMPT PHASE 21
Responsive Design dan UI Polish
Kerjakan hanya Phase 21: Responsive Design dan UI Polish.

Baca docs/ui-guidelines.md secara teliti.

Tugas:
1. Rapikan semua halaman agar mengikuti gaya modern 2026.
2. Gunakan referensi visual vale.com secara konseptual:
   - clean corporate
   - whitespace luas
   - aksen emerald
   - nuansa sustainability/community
   - card rounded besar
   - dashboard rapi
3. Pastikan semua halaman responsive:
   - mobile
   - tablet
   - desktop
4. Pastikan tabel dibungkus overflow-x-auto.
5. Pastikan form nyaman di mobile.
6. Pastikan sidebar desktop dan mobile menu berjalan.
7. Pastikan badge status konsisten.
8. Pastikan toast, modal, empty state, loading state rapi.
9. Pastikan focus ring terlihat.
10. Pastikan tidak ada teks terlalu kecil.

Larangan:
- Jangan gunakan library eksternal.
- Jangan gunakan icon library.
- Jangan gunakan framework.
- Jangan menyalin vale.com secara identik.

Setelah selesai, laporkan:
- Halaman yang dipoles.
- Perubahan UI utama.
- Hasil testing responsive.
- Checklist Phase 21.

24. PROMPT PHASE 22
README
Kerjakan hanya Phase 22: Membuat README.

File yang dikerjakan:
- README.md

Isi README wajib:
1. Nama aplikasi.
2. Deskripsi aplikasi.
3. Stack teknologi.
4. Struktur folder.
5. Cara menjalankan lokal.
6. Akun dummy.
7. Catatan front-end only.
8. Batasan aplikasi.
9. Rencana pengembangan backend/API.

Cara menjalankan:
- VS Code Live Server
- python -m http.server 5500

Akun dummy:
Admin:
- admin@baja.test / 123456

Peserta:
- andi@baja.test / 123456
- siti@baja.test / 123456

Catatan:
- Aplikasi ini hanya prototype front-end.
- Login hanya simulasi.
- Upload file hanya simulasi.
- Perubahan data tidak ditulis permanen ke JSON.

Setelah selesai, laporkan hasil Phase 22.

25. PROMPT PHASE 23
Testing Manual
Kerjakan hanya Phase 23: Testing Manual.

Lakukan audit dan testing manual terhadap aplikasi.

Skenario test:

1. Public Flow
- Home tampil.
- Register tampil.
- Submit form kosong memunculkan validasi.
- Submit form valid memunculkan toast sukses.
- Login tampil.

2. Admin Flow
- Login admin dengan admin@baja.test / 123456.
- Dashboard admin tampil.
- Menu admin tampil.
- Data pendaftar tampil.
- Validasi peserta tampil.
- Verifikasi berkas tampil.
- Status seleksi tampil.
- Pengumuman tampil.
- Logout berhasil.

3. Peserta Flow
- Login peserta dengan andi@baja.test / 123456.
- Dashboard peserta tampil.
- Menu peserta tampil.
- Upload berkas tampil.
- Status pendaftaran tampil.
- Pengumuman aktif tampil.
- Logout berhasil.

4. Role Guard
- Peserta tidak bisa membuka halaman admin.
- Public user tidak bisa membuka halaman admin.
- Public user tidak bisa membuka halaman peserta.
- Unauthorized page tampil.

5. Data Visibility
- Admin melihat semua data.
- Peserta hanya melihat data dirinya sendiri.
- Peserta tidak melihat data peserta lain.
- Hasil validasi hanya tampil jika is_posted = true.

6. Responsive
- Cek mobile.
- Cek tablet.
- Cek desktop.
- Pastikan tabel tidak rusak.

Jika menemukan bug:
- Perbaiki bug tersebut.
- Jelaskan file yang diperbaiki.
- Ulangi test yang relevan.

Setelah selesai, laporkan:
- Hasil test.
- Bug yang ditemukan.
- Perbaikan yang dilakukan.
- Checklist Phase 23.

26. PROMPT PHASE 24
Final Review dan Cleanup
Kerjakan hanya Phase 24: Final Review dan Cleanup.

Tugas:
1. Review seluruh project.
2. Hapus kode tidak terpakai.
3. Rapikan komentar.
4. Pastikan nama file konsisten.
5. Pastikan path Fetch API benar.
6. Pastikan semua JSON valid.
7. Pastikan tidak ada framework.
8. Pastikan tidak ada dependency tambahan.
9. Pastikan tidak ada package.json, node_modules, atau build config.
10. Pastikan README sesuai kondisi aplikasi.
11. Pastikan AGENTS.md tetap ada.
12. Pastikan docs tetap ada.
13. Pastikan semua acceptance criteria terpenuhi.
14. Pastikan tidak ada error console besar.

Acceptance criteria final:
- Aplikasi berjalan dari index.html melalui local server.
- Tailwind CSS Play CDN aktif.
- JavaScript native berjalan.
- Menu dinamis berdasarkan role berjalan.
- Login dummy berjalan.
- Admin melihat seluruh data.
- Peserta hanya melihat data dirinya sendiri.
- Data JSON lokal tersedia lengkap.
- Minimal 10 pendaftar tersedia.
- Form register tervalidasi.
- Upload berkas simulasi berjalan.
- Verifikasi admin simulasi berjalan.
- Posting hasil simulasi berjalan.
- Pengumuman aktif tampil.
- UI mengikuti docs/ui-guidelines.md.
- Responsive di mobile, tablet, desktop.
- README lengkap.

Setelah selesai, berikan final report:
- Ringkasan aplikasi.
- File utama.
- Cara menjalankan.
- Akun dummy.
- Fitur selesai.
- Batasan front-end only.
- Rekomendasi fase backend berikutnya.

27. PROMPT LANJUTAN JIKA CODEX BERHENTI DI TENGAH

Gunakan prompt ini jika Codex berhenti atau konteksnya mulai tersesat.

Lanjutkan pengerjaan aplikasi Pendaftaran Beasiswa BAJA dari phase terakhir yang sudah selesai.

Baca kembali:
- AGENTS.md
- docs/source-of-truth.md
- docs/implementation-plan.md
- docs/ui-guidelines.md

Jangan ubah stack.
Jangan gunakan framework.
Jangan gunakan npm package.
Jangan buat backend.

Identifikasi:
1. Phase terakhir yang sudah selesai.
2. File yang sudah tersedia.
3. Phase berikutnya yang harus dikerjakan.

Setelah itu, lanjutkan hanya ke phase berikutnya berdasarkan docs/implementation-plan.md.

Laporkan:
- Phase yang dilanjutkan.
- File yang dibuat/diubah.
- Checklist phase.
- Issue jika ada.

28. PROMPT UNTUK MEMPERBAIKI BUG
Ada bug pada aplikasi Pendaftaran Beasiswa BAJA.

Sebelum memperbaiki, baca:
- AGENTS.md
- docs/source-of-truth.md
- docs/implementation-plan.md
- docs/ui-guidelines.md

Bug yang terjadi:
[TULISKAN BUG DI SINI]

Tugas:
1. Analisis penyebab bug.
2. Perbaiki hanya file yang relevan.
3. Jangan ubah requirement.
4. Jangan menambahkan framework atau dependency.
5. Jangan merusak flow role admin/peserta.
6. Setelah perbaikan, lakukan testing manual pada area yang terdampak.

Laporkan:
- Penyebab bug.
- File yang diubah.
- Perbaikan yang dilakukan.
- Cara mengetes ulang.

29. PROMPT UNTUK REVIEW KODE
Review kode aplikasi Pendaftaran Beasiswa BAJA.

Gunakan acuan:
- AGENTS.md
- docs/source-of-truth.md
- docs/implementation-plan.md
- docs/ui-guidelines.md

Fokus review:
1. Apakah stack masih sesuai?
2. Apakah ada framework/dependency yang tidak boleh?
3. Apakah index.html menjadi pusat aplikasi?
4. Apakah menu dinamis berdasarkan role?
5. Apakah router dinamis berjalan?
6. Apakah login dummy berjalan?
7. Apakah peserta hanya melihat data dirinya sendiri?
8. Apakah admin melihat seluruh data?
9. Apakah posting rule berjalan?
10. Apakah UI sesuai guideline?
11. Apakah responsive?
12. Apakah README lengkap?

Jangan langsung mengubah kode.
Berikan laporan review terlebih dahulu:
- Temuan kritis
- Temuan sedang
- Temuan ringan
- Rekomendasi perbaikan
30. PROMPT UNTUK MEMBUAT RINGKASAN PROGRESS
Buat ringkasan progress project Pendaftaran Beasiswa BAJA.

Baca:
- AGENTS.md
- docs/implementation-plan.md

Tampilkan:
1. Phase yang sudah selesai.
2. Phase yang belum selesai.
3. File utama yang sudah dibuat.
4. Fitur yang sudah berjalan.
5. Bug atau issue yang masih ada.
6. Rekomendasi langkah berikutnya.

Gunakan format checklist agar mudah dipantau.
31. PROMPT UNTUK LANJUT KE BACKEND DI MASA DEPAN

Gunakan prompt ini nanti setelah front-end selesai.

Aplikasi Pendaftaran Beasiswa BAJA tahap front-end sudah selesai.

Sekarang buat rencana migrasi ke backend/API.

Baca:
- AGENTS.md
- docs/source-of-truth.md
- README.md

Tugas:
1. Identifikasi data JSON yang harus menjadi tabel database.
2. Buat rancangan entity/database:
   - users
   - peserta
   - pendaftar
   - dokumen
   - status_seleksi
   - status_verifikasi_berkas
   - pengumuman
3. Buat rancangan API endpoint.
4. Buat rencana autentikasi production.
5. Buat rencana upload file production.
6. Buat rencana email notification.
7. Buat migration roadmap dari front-end dummy ke backend sungguhan.

Jangan implementasi backend dulu.
Buat dokumen perencanaan terlebih dahulu.
