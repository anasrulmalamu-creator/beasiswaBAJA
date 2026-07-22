# UI GUIDELINE

# Aplikasi Pendaftaran Beasiswa BAJA

Versi: 1.0
Referensi Visual: vale.com
Target Eksekusi: Codex
Stack: HTML Responsive, Tailwind CSS Play CDN, JavaScript Native

---

## 1. Tujuan UI Guideline

UI Guideline ini digunakan sebagai acuan visual dan pengalaman pengguna untuk membangun front-end aplikasi Pendaftaran Beasiswa BAJA.

Desain harus terasa:

* Modern.
* Profesional.
* Bersih.
* Ramah untuk masyarakat umum.
* Mudah digunakan oleh peserta beasiswa.
* Kredibel seperti portal institusi resmi.
* Terinspirasi dari gaya visual vale.com tanpa menyalin mentah-mentah.

Aplikasi BAJA bukan sekadar formulir digital. Ia harus terasa seperti gerbang kesempatan pendidikan: jelas, tenang, terpercaya, dan tidak membuat pengguna tersesat di lorong administrasi.

---

## 2. Prinsip Desain Utama

### 2.1 Clean Corporate

Gunakan tampilan korporat yang bersih:

* Banyak ruang kosong.
* Layout terstruktur.
* Tipografi besar dan jelas.
* Card informatif.
* Navigasi sederhana.
* Tidak terlalu ramai warna.

### 2.2 Human and Community Oriented

Karena aplikasi ini berhubungan dengan beasiswa, tampilkan nuansa:

* Pendidikan.
* Keluarga.
* Harapan masa depan.
* Komunitas.
* Pengembangan masyarakat.

Visual sebaiknya tidak terasa dingin seperti aplikasi pajak, tetapi juga tidak terlalu playful seperti aplikasi anak-anak.

### 2.3 Sustainability Inspired

Mengikuti karakter vale.com yang menonjolkan keberlanjutan dan kontribusi masyarakat, desain BAJA dapat menggunakan:

* Warna hijau sebagai aksen.
* Biru sebagai warna kepercayaan.
* Ilustrasi alam, desa, sekolah, kampus, keluarga, dan generasi muda.
* Copywriting yang menenangkan dan jelas.

### 2.4 Role-Based Experience

Tampilan harus berubah sesuai role:

* Public user: informatif dan persuasif.
* Peserta: sederhana, fokus pada status dan langkah berikutnya.
* Verificator: fokus pada antrean dokumen, status pemeriksaan, dan aksi posting.
* Administrator/Reviewer: padat data, efisien, tabel dan audit jelas.
* Manager: fokus pada kontrol role, status aktif/nonaktif, dan audit trail.

---

## 3. Design Personality

Gunakan karakter desain berikut:

```text id="i5f2sj"
Professional
Clean
Human
Trustworthy
Accessible
Modern
Sustainable
```

Hindari karakter berikut:

```text id="gf6nwm"
Terlalu ramai
Terlalu gelap
Terlalu neon
Terlalu childish
Terlalu kompleks
Terlalu banyak animasi
Terlalu banyak warna status
```

---

## 4. Color System

Gunakan warna berbasis Tailwind CSS.

### 4.1 Primary Color

Warna utama menggunakan biru kehijauan atau emerald-green untuk memberi kesan terpercaya dan berkelanjutan.

Rekomendasi:

```text id="343sxz"
Primary: emerald
Secondary: sky / blue
Neutral: slate
Background: slate-50
```

### 4.2 Tailwind Color Tokens

Gunakan token berikut:

```text id="16ioyv"
Primary:
- emerald-50
- emerald-100
- emerald-600
- emerald-700
- emerald-800

Secondary:
- sky-50
- sky-100
- sky-600
- sky-700

Neutral:
- slate-50
- slate-100
- slate-200
- slate-500
- slate-600
- slate-700
- slate-800
- slate-900

Success:
- green-50
- green-600
- green-700

Warning:
- amber-50
- amber-500
- amber-700

Danger:
- red-50
- red-600
- red-700

Info:
- blue-50
- blue-600
- blue-700
```

### 4.3 Warna Background

Gunakan:

```html id="x9mzdm"
<body class="bg-slate-50 text-slate-800">
```

Untuk section besar:

```html id="trxpfz"
<section class="bg-white">
<section class="bg-emerald-50">
<section class="bg-slate-50">
```

### 4.4 Warna Tombol Utama

Primary button:

```html id="cugclc"
<button class="rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200">
  Daftar Sekarang
</button>
```

Secondary button:

```html id="zftw54"
<button class="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200">
  Pelajari Alur
</button>
```

Danger button:

```html id="djuqhz"
<button class="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-100">
  Tolak
</button>
```

---

## 5. Typography

Gunakan font system agar tidak perlu dependency tambahan.

### 5.1 Font Stack

Gunakan default Tailwind/system font:

```css id="cexcji"
font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

### 5.2 Heading

Hero title:

```html id="w62xcy"
<h1 class="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
  Pendaftaran Beasiswa BAJA
</h1>
```

Page title admin/peserta:

```html id="puffqv"
<h1 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
  Dashboard Admin
</h1>
```

Section title:

```html id="o6tmvi"
<h2 class="text-xl font-bold text-slate-900 sm:text-2xl">
  Alur Pendaftaran
</h2>
```

### 5.3 Body Text

```html id="bgrcqa"
<p class="text-base leading-7 text-slate-600">
  Lengkapi data pendaftaran dan pantau status beasiswa Anda secara digital.
</p>
```

### 5.4 Small Text

```html id="alkhwr"
<p class="text-sm leading-6 text-slate-500">
  Pastikan data yang dimasukkan sesuai dengan dokumen resmi.
</p>
```

---

## 6. Layout System

### 6.1 Public Layout

Public page harus terasa seperti landing page modern.
Public page tetap perlu compact: hero tidak terlalu tinggi, section ringkas, dan form login/register memprioritaskan informasi inti agar pengunjung cepat menemukan aksi daftar atau login.

Struktur:

```text id="35qh9b"
Navbar
Hero Section
Info Beasiswa
Alur Pendaftaran
Dokumen Dibutuhkan
Call to Action
Footer
```

Hero harus menggunakan layout dua kolom di desktop:

* Kiri: heading, deskripsi, CTA.
* Kanan: card visual / ilustrasi / foto placeholder.

Di mobile, layout menjadi satu kolom.

### 6.2 Admin Layout

Admin menggunakan dashboard layout:

```text id="nqhnry"
Sidebar kiri
Topbar
Main content
Card statistik
Tabel data
Modal detail
```

Desktop:

* Sidebar fixed.
* Main content memiliki margin kiri.
* Layout admin harus compact dan efisien: sidebar sekitar 16rem, topbar ringkas, padding konten moderat, kartu/tabel tidak memakai whitespace landing page.

Mobile:

* Sidebar berubah menjadi drawer atau top menu.
* Tabel memiliki horizontal scroll.

### 6.3 Peserta Layout

Peserta menggunakan layout yang lebih sederhana:

```text id="6e0u2r"
Top summary card
Status progress
Action card
Pengumuman
```

Fokus peserta adalah:

* Apa status saya?
* Apa dokumen yang harus saya upload?
* Apa langkah berikutnya?
* Informasi utama harus tampil compact dan efisien agar status, progress, dan tindakan berikutnya terlihat tanpa terlalu banyak scroll.

---

## 7. Grid dan Spacing

Gunakan spacing Tailwind yang konsisten.

### 7.1 Page Container

```html id="908iip"
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
```

### 7.2 Section Padding

```html id="wyb1my"
<section class="py-12 sm:py-16 lg:py-20">
```

### 7.3 Dashboard Content

```html id="bt3rkq"
<div class="space-y-6">
```

### 7.4 Card Grid

```html id="apkm0a"
<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
```

### 7.5 Form Grid

```html id="wzxqay"
<div class="grid gap-4 sm:grid-cols-2">
```

---

## 8. Components Guideline

## 8.1 Navbar Public

Navbar harus sederhana:

* Logo BAJA di kiri.
* Menu public di tengah/kanan.
* Tombol Login dan Daftar.

Contoh:

```html id="i9snzb"
<header class="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
    <div class="flex items-center gap-3">
      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold text-white">
        B
      </div>
      <div>
        <p class="text-sm font-bold text-slate-900">BAJA</p>
        <p class="text-xs text-slate-500">Beasiswa Pendidikan</p>
      </div>
    </div>

    <nav class="hidden items-center gap-6 md:flex">
      <button class="text-sm font-medium text-slate-600 hover:text-emerald-700">Beranda</button>
      <button class="text-sm font-medium text-slate-600 hover:text-emerald-700">Daftar</button>
      <button class="text-sm font-medium text-slate-600 hover:text-emerald-700">Login</button>
    </nav>
  </div>
</header>
```

---

## 8.2 Hero Section

Hero harus besar, bersih, dan informatif.

Referensi rasa visual:

* Judul besar.
* Narasi singkat.
* CTA jelas.
* Visual card/foto di sisi kanan.
* Aksen hijau/biru lembut.

Contoh:

```html id="hacwgh"
<section class="relative overflow-hidden bg-white">
  <div class="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-emerald-50 to-white"></div>

  <div class="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
    <div class="flex flex-col justify-center">
      <span class="mb-4 inline-flex w-fit rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
        Pendaftaran Beasiswa BAJA
      </span>

      <h1 class="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
        Kesempatan pendidikan yang lebih mudah diakses
      </h1>

      <p class="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
        Daftar, lengkapi dokumen, dan pantau status beasiswa Anda secara digital melalui satu portal yang sederhana dan transparan.
      </p>

      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <button class="rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800">
          Daftar Sekarang
        </button>
        <button class="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          Lihat Alur Pendaftaran
        </button>
      </div>
    </div>

    <div class="rounded-[2rem] bg-slate-100 p-4 shadow-sm">
      <div class="aspect-[4/3] rounded-[1.5rem] bg-gradient-to-br from-emerald-100 via-sky-50 to-white p-6">
        <div class="h-full rounded-[1.25rem] border border-white/70 bg-white/70 p-6 shadow-sm backdrop-blur">
          <p class="text-sm font-semibold text-emerald-700">Status Pendaftaran</p>
          <div class="mt-6 space-y-4">
            <div class="h-3 w-3/4 rounded-full bg-slate-200"></div>
            <div class="h-3 w-1/2 rounded-full bg-slate-200"></div>
            <div class="h-24 rounded-2xl bg-white shadow-sm"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

---

## 8.3 Sidebar Admin

Sidebar admin harus tegas, rapi, dan mudah dipindai.

```html id="9o09n6"
<aside class="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white lg:block">
  <div class="flex h-16 items-center gap-3 border-b border-slate-200 px-6">
    <div class="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold text-white">
      B
    </div>
    <div>
      <p class="text-sm font-bold text-slate-900">BAJA Admin</p>
      <p class="text-xs text-slate-500">Portal Beasiswa</p>
    </div>
  </div>

  <nav class="space-y-1 px-4 py-6">
    <button class="flex w-full items-center rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
      Dashboard
    </button>
    <button class="flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
      Data Pendaftar
    </button>
  </nav>
</aside>
```

---

## 8.4 Topbar

Topbar digunakan di admin dan peserta.

Elemen:

* Judul halaman.
* Nama user.
* Role badge.
* Tombol logout.
* Mobile menu button.

```html id="94kz3f"
<header class="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
  <div class="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
    <div>
      <p class="text-xs font-medium uppercase tracking-wide text-slate-500">Portal BAJA</p>
      <h1 class="text-lg font-bold text-slate-900">Dashboard</h1>
    </div>

    <div class="flex items-center gap-3">
      <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        Administrator
      </span>
      <button class="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
        Logout
      </button>
    </div>
  </div>
</header>
```

---

## 8.5 Card Statistik

Gunakan card dengan sudut besar dan shadow ringan.

```html id="li94k9"
<div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
  <div class="flex items-start justify-between gap-4">
    <div>
      <p class="text-sm font-medium text-slate-500">Total Pendaftar</p>
      <p class="mt-3 text-3xl font-bold text-slate-900">120</p>
    </div>
    <div class="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
      <!-- icon placeholder -->
    </div>
  </div>
  <p class="mt-4 text-xs text-slate-500">
    Diperbarui dari database dummy lokal
  </p>
</div>
```

---

## 8.6 Table Responsive

Tabel harus mudah dibaca dan tidak rusak di mobile.

```html id="s23f4z"
<div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
  <div class="border-b border-slate-200 px-5 py-4">
    <h2 class="text-base font-bold text-slate-900">Data Pendaftar</h2>
    <p class="mt-1 text-sm text-slate-500">Daftar peserta yang melakukan pendaftaran beasiswa.</p>
  </div>

  <div class="overflow-x-auto">
    <table class="min-w-full divide-y divide-slate-200">
      <thead class="bg-slate-50">
        <tr>
          <th class="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Nama</th>
          <th class="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Email</th>
          <th class="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Status</th>
          <th class="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">Aksi</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100 bg-white">
        <tr class="hover:bg-slate-50">
          <td class="px-5 py-4 text-sm font-medium text-slate-900">Andi Saputra</td>
          <td class="px-5 py-4 text-sm text-slate-600">andi@baja.test</td>
          <td class="px-5 py-4 text-sm">
            <span class="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
              Menunggu Validasi
            </span>
          </td>
          <td class="px-5 py-4 text-right text-sm">
            <button class="font-semibold text-emerald-700 hover:text-emerald-800">Detail</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

---

## 8.7 Form Design

Form harus terasa ringan dan tidak menakutkan.

Label jelas, helper text tersedia, validasi mudah dibaca.

```html id="n5xsq6"
<div>
  <label class="block text-sm font-semibold text-slate-700">
    Nama Lengkap
  </label>
  <input
    type="text"
    class="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-100"
    placeholder="Masukkan nama lengkap"
  />
  <p class="mt-2 text-xs text-slate-500">
    Sesuaikan dengan dokumen identitas resmi.
  </p>
</div>
```

Form card:

```html id="mcbdgt"
<div class="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
```

---

## 8.8 Badge Status

Codex wajib menggunakan badge konsisten.

```javascript id="whgu73"
const badgeMap = {
  "Akses Disetujui": "bg-green-50 text-green-700",
  "Menunggu Validasi Admin": "bg-amber-50 text-amber-700",
  "Akses Ditolak": "bg-red-50 text-red-700",
  "Valid": "bg-green-50 text-green-700",
  "Tidak Valid": "bg-red-50 text-red-700",
  "Perlu Perbaikan": "bg-amber-50 text-amber-700",
  "Belum Upload": "bg-slate-100 text-slate-600",
  "Menunggu Verifikasi": "bg-blue-50 text-blue-700",
  "Diterima": "bg-green-50 text-green-700",
  "Tidak Diterima": "bg-red-50 text-red-700",
  "Belum Diposting": "bg-slate-100 text-slate-600",
  "Sudah Diposting": "bg-green-50 text-green-700"
};
```

Badge HTML:

```html id="0x8q30"
<span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold bg-green-50 text-green-700">
  Valid
</span>
```

---

## 8.9 Modal

Gunakan modal sederhana.

```html id="c7dfwl"
<div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
  <div class="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-xl">
    <div class="flex items-start justify-between gap-4">
      <div>
        <h2 class="text-lg font-bold text-slate-900">Detail Peserta</h2>
        <p class="mt-1 text-sm text-slate-500">Informasi lengkap data pendaftar.</p>
      </div>
      <button class="rounded-full p-2 text-slate-500 hover:bg-slate-100">✕</button>
    </div>

    <div class="mt-6">
      <!-- modal content -->
    </div>
  </div>
</div>
```

---

## 8.10 Toast Notification

Toast muncul di kanan atas desktop dan bawah layar pada mobile.

```html id="eqneqp"
<div class="fixed right-4 top-4 z-50 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 shadow-lg">
  Data berhasil disimpan.
</div>
```

Jenis toast:

* Success.
* Error.
* Warning.
* Info.

---

## 8.11 Empty State

Digunakan jika data kosong.

```html id="rdx2z7"
<div class="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
  <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
    !
  </div>
  <h3 class="mt-4 text-base font-bold text-slate-900">Belum ada data</h3>
  <p class="mt-2 text-sm text-slate-500">
    Data akan tampil setelah tersedia di database dummy lokal.
  </p>
</div>
```

---

## 9. Page-Specific UI Rules

## 9.1 Halaman Home

Home harus terasa seperti portal resmi.

Elemen wajib:

* Hero besar.
* CTA Daftar dan Login.
* Step alur pendaftaran.
* Dokumen yang dibutuhkan.
* Informasi transparansi proses.

Step card:

```text id="bsgjl6"
1. Daftar Akun
2. Validasi Admin
3. Upload Berkas
4. Verifikasi Berkas
5. Pantau Hasil
```

---

## 9.2 Halaman Register

Register harus dibagi menjadi beberapa section agar tidak terasa panjang.
Jika pendaftaran sedang dinonaktifkan oleh admin, tampilkan alert yang jelas di atas form, disable input dan tombol submit, serta gunakan copy yang menenangkan agar calon peserta memahami bahwa periode pendaftaran sedang ditutup.

Struktur:

```text id="xlib9t"
Card utama
- Data Identitas
- Data Kontak
- Data Pendidikan
- Data Keluarga
- Data Akun
- Tombol Submit
```

Gunakan urutan lima langkah: Data Identitas, Data Kontak, Pendidikan, Keluarga, lalu Data Akun. Bagian Pendidikan memuat Jenjang Pendidikan, Asal Sekolah/Universitas, dan IPK. Input IPK menggunakan kontrol numerik skala 0,00–4,00 dengan helper text yang jelas. Bagian Keluarga memuat ID Orang Tua / BN, Nama Orang Tua, Status Kepegawaian, dan Alamat Rumah.

Gunakan grid dua kolom di desktop, satu kolom di mobile.

---

## 9.3 Halaman Login

Login harus sederhana.

Struktur:

```text id="09q7l5"
Kiri: branding BAJA / info singkat
Kanan: form login
```

Form login wajib memuat field Email, Password, dan Role Akses. Role menggunakan select dengan pilihan Peserta, Verificator, Administrator/Reviewer, dan Manager. Pesan kesalahan harus menjelaskan jika role pilihan tidak sesuai dengan akun atau sedang dinonaktifkan.

Atau satu card tengah di mobile.

Tampilkan akun dummy kecil di bawah form untuk tahap development:

```text id="nvo8my"
Admin: admin@baja.test / 123456
Peserta: andi@baja.test / 123456
Verificator: verificator@baja.test / 123456
Manager: manager@baja.test / 123456
```

## 9.3.1 Dashboard Verificator

Dashboard menonjolkan dua pekerjaan utama: Verifikasi Berkas dan Status Seleksi. Tambahkan empat statistic card—Total Peserta, Dalam Proses, Sudah Diposting, dan Diterima—serta tabel status seleksi terbaru dengan badge status dan posting. Halaman Verifikasi Berkas dan Status Seleksi menggunakan tampilan yang sama persis dengan Administrator. Jangan tampilkan menu administrasi pendaftar, pengumuman, atau pengelolaan role.

## 9.3.2 Dashboard dan Kelola Role Manager

Dashboard Manager menggunakan statistik card yang sama dengan Dashboard Administrator: Total Pendaftar, Menunggu Validasi, Akses Disetujui, Dokumen Menunggu Verifikasi, Dokumen Valid, Perlu Perbaikan, Hasil Belum Diposting, dan Pengumuman Aktif. Tambahkan badge `View Only` dan tabel status seleksi peserta. Jangan tampilkan tombol edit, posting, atau aksi operasional pada dashboard.

Kelola Role menggunakan tabel responsif berbasis data `users`, bukan card definisi role. Kolom minimal: ID, pengguna, role, status, tanggal dibuat, dan aksi. Urutkan Manager, Administrator, Verificator, lalu Peserta. Gunakan tombol Aktifkan/Nonaktifkan berwarna amber, Edit berwarna emerald, dan Hapus berwarna merah. Form edit ditampilkan dalam modal dan aksi hapus meminta konfirmasi.

## 9.3.3 Halaman Audit Trail

Audit Trail menggunakan tabel responsif dengan kolom waktu, pelaku, aksi, objek, perubahan sebelum/sesudah, dan catatan. Sediakan pencarian serta filter jenis aksi. Halaman hanya dapat dibuka Administrator dan Manager.

---

## 9.4 Dashboard Admin

Prioritas admin:

* Statistik cepat.
* Data terbaru.
* Status pekerjaan yang perlu tindakan.
* Pemanfaatan ruang efisien agar tabel, filter, dan kontrol administrasi terlihat tanpa terlalu banyak scroll.

Urutan tampilan:

```text id="r19csc"
Page heading
Statistik cards
Quick action
Tabel pendaftar terbaru
Ringkasan verifikasi
```

---

## 9.5 Data Pendaftar

Prioritas:

* Status buka/tutup pendaftaran peserta baru mudah terlihat.
* Tombol Aktifkan Pendaftaran dan Nonaktifkan Pendaftaran mudah ditemukan.
* Search mudah ditemukan.
* Filter status terlihat.
* Tabel tidak terlalu padat.
* Aksi detail jelas.

Gunakan toolbar:

```html id="qnnm6r"
<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
  <input class="..." placeholder="Cari nama, email, atau NIK" />
  <select class="...">
    <option>Semua Status</option>
  </select>
</div>
```

---

## 9.6 Validasi Peserta

Gunakan desain yang membuat admin cepat mengambil keputusan.

Tombol:

* Setujui Akses: hijau.
* Tolak Akses: merah.
* Detail: neutral.

Tambahkan alert info:

```text id="1gs76l"
Peserta yang disetujui akan dapat login menggunakan email dan password dummy.
```

Bagian Menunggu Validasi harus padat dan mudah dipindai: card kecil dengan padding ringkas, dua kolom pada tablet, dan tiga kolom pada desktop lebar. Informasi ringkas cukup memuat identitas utama, NIK, tanggal daftar, jenjang, IPK, catatan singkat, dan tombol keputusan; data lengkap tetap tersedia melalui modal Detail.

Di bawah daftar keputusan, tampilkan audit trail ringkas yang memuat pelaku, waktu, ID Pendaftar, keputusan sebelum/sesudah, dan catatan.

---

## 9.7 Verifikasi Berkas

Tampilan terbaik:

* List peserta di atas.
* Detail dokumen dalam card/table.
* Status dokumen menggunakan badge.
* Catatan admin mudah diisi.
* Setiap card peserta menampilkan ID Pendaftar.
* List peserta memakai jarak rapat: satu kolom mobile, dua kolom tablet, dan tiga kolom desktop lebar.
* Card menggunakan radius dan padding lebih kecil daripada card detail agar banyak peserta dapat dipindai tanpa scroll berlebih.
* Audit trail terbaru ditampilkan setelah area verifikasi dan memuat pelaku, waktu, dokumen, serta status sebelum/sesudah.

Dokumen wajib ditampilkan sebagai checklist:

```text id="x37dia"
KTP/Kartu Pelajar
BN Orang Tua
Kartu Keluarga
Surat Keterangan Aktif Kuliah
Transkrip Nilai
Akreditasi Sekolah/Universitas
Nomor Rekening Bank
Status Kepegawaian
```

---

## 9.8 Status Seleksi Admin

Halaman ini harus sangat jelas membedakan:

* Status seleksi.
* Status posting.

Gunakan dua badge berbeda:

```text id="uzw8bf"
Status Seleksi: Diterima
Status Posting: Sudah Diposting
```

Tombol posting:

* Posting hasil ini.
* Posting semua hasil.

Gunakan warna hijau untuk posting.

---

## 9.9 Dashboard Peserta

Dashboard peserta harus seperti “peta perjalanan”.
Gunakan layout compact: hero ringkas, kartu status padat, dan progress tetap mudah dipindai di desktop maupun mobile.

Tampilkan progress:

```text id="0k18tm"
Daftar Akun → Validasi Akses → Upload Berkas → Verifikasi → Hasil Seleksi
```

Gunakan stepper horizontal di desktop dan vertical di mobile.

---

## 9.10 Upload Berkas Peserta

Gunakan card per dokumen.

Setiap card berisi:

* Nama dokumen.
* Status upload.
* Input file.
* Nama file yang dipilih.
* Catatan jika ada.

Jangan membuat peserta bingung. Setiap card harus punya instruksi singkat.
Card upload harus tetap compact: instruksi singkat, status mudah terlihat, dan area pilih file tidak memakan ruang berlebihan.

---

## 9.11 Status Pendaftaran Peserta

Halaman ini harus menjawab:

```text id="m05vtg"
Apakah saya sudah terdaftar?
Apakah berkas saya valid?
Apakah hasil saya sudah diumumkan?
Apa yang harus saya lakukan berikutnya?
```

Jika belum diposting admin, tampilkan alert netral:

```html id="6f481r"
<div class="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-amber-800">
  Hasil validasi belum diposting oleh admin. Silakan cek kembali secara berkala.
</div>
```

---

## 10. Responsive Rules

### 10.1 Breakpoints

Gunakan Tailwind breakpoint:

```text id="eza7jh"
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

### 10.2 Mobile First

Mulai desain dari mobile, lalu naik ke desktop.

Contoh:

```html id="uwpmpx"
<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
```

### 10.3 Table Mobile

Semua tabel harus dibungkus:

```html id="mjgmef"
<div class="overflow-x-auto">
```

### 10.4 Sidebar Mobile

Di mobile, sidebar tidak boleh memakan layar.

Pilihan:

* Gunakan hamburger drawer.
* Atau gunakan top navigation sederhana.

---

## 11. Accessibility Rules

Codex wajib memperhatikan aksesibilitas dasar:

* Semua input punya label.
* Tombol punya teks jelas.
* Warna status tidak menjadi satu-satunya informasi.
* Gunakan teks status.
* Focus ring terlihat.
* Kontras warna cukup.
* Jangan gunakan font terlalu kecil.
* Jangan gunakan placeholder sebagai satu-satunya label.

Contoh focus:

```html id="ugfjbq"
focus:outline-none focus:ring-4 focus:ring-emerald-100
```

---

## 12. Interaction Rules

### 12.1 Hover

Gunakan hover halus:

```html id="tlw658"
hover:bg-slate-50
hover:text-emerald-700
hover:shadow-md
```

### 12.2 Transition

Gunakan transisi ringan:

```html id="3uh4d9"
transition duration-200
```

### 12.3 Loading State

Saat fetch data:

```html id="9mf4dy"
<div class="animate-pulse space-y-3">
  <div class="h-4 w-1/3 rounded bg-slate-200"></div>
  <div class="h-24 rounded-3xl bg-slate-200"></div>
</div>
```

### 12.4 Disabled Button

```html id="1vmzxv"
<button class="cursor-not-allowed rounded-full bg-slate-200 px-5 py-3 text-sm font-semibold text-slate-500" disabled>
  Memproses...
</button>
```

---

## 13. Icon Rules

Karena tidak boleh menambah dependency, gunakan salah satu opsi:

1. Emoji sederhana dan profesional.
2. Inline SVG sederhana.
3. Initial letter dalam lingkaran.

Rekomendasi:

* Untuk produksi front-end dummy, gunakan inline SVG sederhana.
* Hindari emoji berlebihan di UI utama.

Contoh icon placeholder:

```html id="v7h249"
<div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6l4 2" />
  </svg>
</div>
```

---

## 14. Content Writing Rules

Gunakan bahasa Indonesia yang jelas dan singkat.

### 14.1 Tombol

Gunakan teks:

```text id="yf57wf"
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

Hindari:

```text id="yr6gbs"
Submit
OK
Click Here
Proceed
Action
```

### 14.2 Pesan Error

Gunakan pesan spesifik:

```text id="2rzc87"
Email wajib diisi.
Format email tidak valid.
ID Orang Tua / BN harus 8 digit angka.
Password minimal 6 karakter.
```

Hindari:

```text id="9ny2lq"
Invalid input.
Error.
Wrong.
```

### 14.3 Pesan Sukses

```text id="e6xyq6"
Pendaftaran berhasil dikirim. Silakan menunggu validasi admin.
Akses peserta berhasil disetujui.
Hasil validasi berhasil diposting.
Dokumen berhasil dipilih dan menunggu verifikasi.
```

---

## 15. Visual Treatment Inspired by vale.com

Gunakan inspirasi berikut:

### 15.1 Large Editorial Sections

Halaman public boleh memakai section besar dengan headline kuat dan narasi pendek.

### 15.2 Photo / Image Placeholder

Gunakan area visual yang menyerupai foto korporat:

* Pelajar.
* Keluarga.
* Sekolah.
* Komunitas.
* Alam.
* Desa.
* Ruang administrasi.

Karena belum ada aset final, gunakan gradient card atau placeholder SVG.

### 15.3 Sustainability Accent

Tambahkan elemen visual lembut:

* Green gradient.
* Organic rounded shapes.
* Soft background section.

Contoh:

```html id="sjb8b6"
<div class="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-100 blur-3xl"></div>
```

### 15.4 Corporate Trust

Gunakan teks seperti:

```text id="xhyg6y"
Transparan
Mudah Dipantau
Aman untuk Simulasi Front-End
Terstruktur
```

---

## 16. Do and Don’t

### Do

* Gunakan whitespace luas.
* Gunakan card rounded besar.
* Gunakan warna hijau dan slate secara konsisten.
* Gunakan CTA yang jelas.
* Gunakan table responsive.
* Gunakan badge status.
* Gunakan modal detail.
* Gunakan toast notification.
* Gunakan copywriting Bahasa Indonesia yang mudah dipahami.

### Don’t

* Jangan gunakan warna neon.
* Jangan gunakan banyak font.
* Jangan gunakan animasi berat.
* Jangan membuat tabel terlalu sempit.
* Jangan menyembunyikan status penting.
* Jangan membuat halaman admin terlalu seperti landing page.
* Jangan membuat halaman peserta terlalu padat.
* Jangan menggunakan library icon eksternal.
* Jangan mengambil desain vale.com secara identik.

---

## 17. Tailwind CDN Rules

Karena menggunakan Tailwind CSS Play CDN, semua styling utama ditulis langsung sebagai class HTML.

Boleh menggunakan `assets/css/custom.css` hanya untuk:

* Scrollbar.
* Utility tambahan kecil.
* Print style jika dibutuhkan.
* Fix minor yang sulit dilakukan dengan class Tailwind.

Jangan membuat CSS besar yang menggantikan Tailwind.

---

## 18. Suggested Custom CSS

Isi `assets/css/custom.css`:

```css id="7iiqfx"
html {
  scroll-behavior: smooth;
}

body {
  text-rendering: optimizeLegibility;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #f1f5f9;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 999px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
```

---

## 19. Required UI Components Checklist

Codex wajib membuat/menerapkan:

* [ ] Public navbar.
* [ ] Hero section.
* [ ] CTA button.
* [ ] Sidebar admin.
* [ ] Sidebar/menu peserta.
* [ ] Mobile menu.
* [ ] Topbar.
* [ ] Statistik card.
* [ ] Table responsive.
* [ ] Search input.
* [ ] Filter select.
* [ ] Badge status.
* [ ] Form input.
* [ ] File upload card.
* [ ] Modal detail.
* [ ] Toast notification.
* [ ] Empty state.
* [ ] Loading state.
* [ ] Unauthorized state.
* [ ] Not found state.

---

## 20. Page Visual Acceptance Criteria

UI dianggap sesuai jika:

1. Tampilan public terasa seperti portal resmi beasiswa.
2. Warna utama konsisten menggunakan emerald/slate/white.
3. Layout responsif di mobile, tablet, dan desktop.
4. Semua tabel dapat dibaca di mobile.
5. Semua form memiliki label dan validasi yang jelas.
6. Semua status memiliki badge.
7. Halaman public terasa resmi, compact, dan tidak memaksa scroll berlebih untuk aksi daftar atau login.
8. Dashboard admin mudah dibaca dan compact untuk pekerjaan administratif berulang.
9. Dashboard peserta menjawab status dan langkah berikutnya dalam layout compact yang efisien.
10. Tombol aksi utama mudah ditemukan.
11. Desain tidak menggunakan dependency eksternal selain Tailwind CDN.
12. Tampilan tidak menyalin vale.com secara langsung, hanya mengambil arah visualnya.
13. UI terasa modern, bersih, dan kredibel untuk tahun 2026.

---

## 21. Prompt Eksekusi untuk Codex

Gunakan prompt berikut setelah Source of Truth dan Implementation Plan dimasukkan ke project.

```text id="4w6maq"
Kamu adalah front-end developer yang membangun aplikasi Pendaftaran Beasiswa BAJA.

Gunakan UI Guideline ini sebagai standar desain utama.

Desain harus modern, bersih, profesional, responsif, dan terinspirasi dari karakter visual vale.com:
- corporate clean
- banyak whitespace
- aksen hijau/emerald
- nuansa keberlanjutan dan komunitas
- layout editorial untuk public page
- dashboard yang rapi untuk admin
- pengalaman sederhana untuk peserta

Stack wajib:
- HTML responsive
- Tailwind CSS Play CDN
- JavaScript native

Larangan:
- Jangan gunakan framework
- Jangan gunakan npm package
- Jangan gunakan icon library eksternal
- Jangan gunakan build tools
- Jangan menyalin desain vale.com secara identik

Terapkan komponen:
- navbar
- sidebar
- topbar
- hero section
- statistic card
- responsive table
- badge status
- modal
- toast
- empty state
- loading state
- form validation UI
- file upload card

Pastikan semua halaman mengikuti warna, spacing, typography, dan interaction rules dari UI Guideline.
```
