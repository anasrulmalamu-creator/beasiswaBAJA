-- MySQL CRUD schema for Aplikasi Pendaftaran Beasiswa BAJA
-- Target: MySQL 8.x
-- Catatan: proyek saat ini front-end only. SQL ini adalah rancangan awal
-- untuk backend/database berdasarkan JSON dan CRUD simulasi di LocalStorage.

CREATE DATABASE IF NOT EXISTS baja_scholarship
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE baja_scholarship;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS app_settings;
DROP TABLE IF EXISTS audit_trails;
DROP TABLE IF EXISTS pengumuman;
DROP TABLE IF EXISTS status_verifikasi_berkas;
DROP TABLE IF EXISTS status_seleksi;
DROP TABLE IF EXISTS dokumen;
DROP TABLE IF EXISTS peserta;
DROP TABLE IF EXISTS pendaftar;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS access_roles;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE access_roles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  role_key VARCHAR(50) NOT NULL,
  role_name VARCHAR(100) NOT NULL,
  description TEXT NULL,
  permissions JSON NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  is_system TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY access_roles_key_unique (role_key)
) ENGINE=InnoDB;

CREATE TABLE users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(191) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  status ENUM('Aktif', 'Nonaktif', 'Akses Disetujui', 'Menunggu Validasi Admin', 'Akses Ditolak') NOT NULL DEFAULT 'Aktif',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY users_email_unique (email),
  KEY users_role_index (role),
  CONSTRAINT users_role_fk FOREIGN KEY (role) REFERENCES access_roles(role_key)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE pendaftar (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama_lengkap VARCHAR(150) NOT NULL,
  nik VARCHAR(32) NOT NULL,
  email VARCHAR(191) NOT NULL,
  no_hp VARCHAR(32) NOT NULL,
  id_orang_tua_bn CHAR(8) NOT NULL,
  nama_orang_tua VARCHAR(150) NOT NULL,
  jenjang_pendidikan ENUM('SMU', 'Diploma', 'S1') NOT NULL,
  asal_sekolah_universitas VARCHAR(191) NOT NULL,
  ipk DECIMAL(3,2) NOT NULL DEFAULT 0.00,
  status_kepegawaian ENUM('Aktif', 'Pensiun') NOT NULL,
  alamat TEXT NOT NULL,
  status_validasi_admin ENUM('Menunggu Validasi Admin', 'Akses Disetujui', 'Akses Ditolak') NOT NULL DEFAULT 'Menunggu Validasi Admin',
  catatan_admin TEXT NULL,
  tanggal_daftar DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  validated_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY pendaftar_nik_unique (nik),
  UNIQUE KEY pendaftar_email_unique (email),
  KEY pendaftar_status_index (status_validasi_admin),
  CONSTRAINT pendaftar_ipk_check CHECK (ipk >= 0.00 AND ipk <= 4.00),
  CONSTRAINT pendaftar_nik_check CHECK (nik REGEXP '^[0-9]+$'),
  CONSTRAINT pendaftar_no_hp_check CHECK (no_hp REGEXP '^[0-9]+$'),
  CONSTRAINT pendaftar_bn_check CHECK (id_orang_tua_bn REGEXP '^[0-9]{8}$')
) ENGINE=InnoDB;

CREATE TABLE peserta (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id BIGINT UNSIGNED NOT NULL,
  pendaftar_id BIGINT UNSIGNED NULL,
  nama_lengkap VARCHAR(150) NOT NULL,
  nik VARCHAR(32) NOT NULL,
  email VARCHAR(191) NOT NULL,
  no_hp VARCHAR(32) NOT NULL,
  id_orang_tua_bn CHAR(8) NOT NULL,
  nama_orang_tua VARCHAR(150) NOT NULL,
  jenjang_pendidikan ENUM('SMU', 'Diploma', 'S1') NOT NULL,
  asal_sekolah_universitas VARCHAR(191) NOT NULL,
  ipk DECIMAL(3,2) NOT NULL DEFAULT 0.00,
  status_kepegawaian ENUM('Aktif', 'Pensiun') NOT NULL,
  alamat TEXT NOT NULL,
  status_akses ENUM('Akses Disetujui', 'Menunggu Validasi Admin', 'Akses Ditolak') NOT NULL DEFAULT 'Menunggu Validasi Admin',
  status_upload_berkas ENUM('Belum Upload', 'Menunggu Verifikasi') NOT NULL DEFAULT 'Belum Upload',
  status_verifikasi ENUM('Belum Upload', 'Menunggu Verifikasi', 'Valid', 'Tidak Valid', 'Perlu Perbaikan') NOT NULL DEFAULT 'Belum Upload',
  status_seleksi ENUM('Belum Diproses', 'Dalam Seleksi', 'Lolos Administrasi', 'Tidak Lolos Administrasi', 'Diterima', 'Tidak Diterima', 'Cadangan') NOT NULL DEFAULT 'Belum Diproses',
  catatan_admin TEXT NULL,
  tanggal_daftar DATETIME NOT NULL,
  tanggal_updated DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY peserta_user_unique (user_id),
  UNIQUE KEY peserta_nik_unique (nik),
  UNIQUE KEY peserta_email_unique (email),
  UNIQUE KEY peserta_pendaftar_unique (pendaftar_id),
  CONSTRAINT peserta_ipk_check CHECK (ipk >= 0.00 AND ipk <= 4.00),
  CONSTRAINT peserta_nik_check CHECK (nik REGEXP '^[0-9]+$'),
  CONSTRAINT peserta_no_hp_check CHECK (no_hp REGEXP '^[0-9]+$'),
  CONSTRAINT peserta_bn_check CHECK (id_orang_tua_bn REGEXP '^[0-9]{8}$'),
  CONSTRAINT peserta_pendaftar_fk FOREIGN KEY (pendaftar_id) REFERENCES pendaftar(id)
    ON UPDATE CASCADE
    ON DELETE SET NULL,
  CONSTRAINT peserta_user_fk FOREIGN KEY (user_id) REFERENCES users(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE dokumen (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  peserta_id BIGINT UNSIGNED NOT NULL,
  jenis_dokumen ENUM('KTP/Kartu Pelajar', 'BN Orang Tua', 'Kartu Keluarga', 'Surat Keterangan Aktif Kuliah', 'Transkrip Nilai', 'Akreditasi Sekolah/Universitas', 'Nomor Rekening Bank', 'Status Kepegawaian') NOT NULL,
  nama_file VARCHAR(255) NULL,
  status_upload ENUM('Belum Upload', 'Menunggu Verifikasi') NOT NULL DEFAULT 'Belum Upload',
  status_verifikasi ENUM('Belum Upload', 'Menunggu Verifikasi', 'Valid', 'Tidak Valid', 'Perlu Perbaikan') NOT NULL DEFAULT 'Belum Upload',
  catatan_admin TEXT NULL,
  tanggal_upload DATETIME NULL,
  tanggal_verifikasi DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY dokumen_peserta_jenis_unique (peserta_id, jenis_dokumen),
  KEY dokumen_status_index (status_upload, status_verifikasi),
  CONSTRAINT dokumen_peserta_fk FOREIGN KEY (peserta_id) REFERENCES peserta(id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE status_seleksi (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  peserta_id BIGINT UNSIGNED NOT NULL,
  status_seleksi ENUM('Belum Diproses', 'Dalam Seleksi', 'Lolos Administrasi', 'Tidak Lolos Administrasi', 'Diterima', 'Tidak Diterima', 'Cadangan') NOT NULL DEFAULT 'Belum Diproses',
  catatan_admin TEXT NULL,
  is_posted TINYINT(1) NOT NULL DEFAULT 0,
  posted_at DATETIME NULL,
  tanggal_updated DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY status_seleksi_peserta_unique (peserta_id),
  KEY status_seleksi_posting_index (is_posted, status_seleksi),
  CONSTRAINT status_seleksi_peserta_fk FOREIGN KEY (peserta_id) REFERENCES peserta(id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE status_verifikasi_berkas (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  peserta_id BIGINT UNSIGNED NOT NULL,
  total_dokumen INT UNSIGNED NOT NULL DEFAULT 0,
  dokumen_valid INT UNSIGNED NOT NULL DEFAULT 0,
  dokumen_tidak_valid INT UNSIGNED NOT NULL DEFAULT 0,
  dokumen_perlu_perbaikan INT UNSIGNED NOT NULL DEFAULT 0,
  status_akhir_berkas ENUM('Belum Upload', 'Menunggu Upload', 'Menunggu Verifikasi', 'Valid', 'Tidak Valid', 'Perlu Perbaikan') NOT NULL DEFAULT 'Belum Upload',
  catatan_verifikasi TEXT NULL,
  is_posted TINYINT(1) NOT NULL DEFAULT 0,
  posted_at DATETIME NULL,
  tanggal_updated DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY status_verifikasi_peserta_unique (peserta_id),
  KEY status_verifikasi_posting_index (is_posted, status_akhir_berkas),
  CONSTRAINT status_verifikasi_peserta_fk FOREIGN KEY (peserta_id) REFERENCES peserta(id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE pengumuman (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  judul VARCHAR(200) NOT NULL,
  isi TEXT NOT NULL,
  tanggal_publikasi DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  tanggal_updated DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY pengumuman_active_date_index (is_active, tanggal_publikasi)
) ENGINE=InnoDB;

CREATE TABLE app_settings (
  setting_key VARCHAR(100) NOT NULL,
  setting_value VARCHAR(255) NOT NULL,
  description VARCHAR(255) NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (setting_key)
) ENGINE=InnoDB;

CREATE TABLE audit_trails (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  actor_user_id BIGINT UNSIGNED NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  entity_id BIGINT UNSIGNED NOT NULL,
  peserta_id BIGINT UNSIGNED NULL,
  previous_value JSON NULL,
  new_value JSON NULL,
  note TEXT NULL,
  ip_address VARCHAR(45) NULL,
  user_agent VARCHAR(500) NULL,
  occurred_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY audit_entity_index (entity_type, entity_id, occurred_at),
  KEY audit_peserta_index (peserta_id, occurred_at),
  KEY audit_actor_index (actor_user_id, occurred_at),
  CONSTRAINT audit_actor_fk FOREIGN KEY (actor_user_id) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT audit_peserta_fk FOREIGN KEY (peserta_id) REFERENCES peserta(id)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

-- Set @audit_actor_user_id pada koneksi setelah autentikasi admin agar pelaku tercatat.
-- Trigger membuat audit append-only untuk seluruh aktivitas validasi/verifikasi.
DELIMITER $$
CREATE TRIGGER audit_user_access_update
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
  IF NOT (OLD.name <=> NEW.name) OR NOT (OLD.email <=> NEW.email)
     OR NOT (OLD.role <=> NEW.role) OR NOT (OLD.status <=> NEW.status) THEN
    INSERT INTO audit_trails
      (actor_user_id, action, entity_type, entity_id, previous_value, new_value, note)
    VALUES
      (@audit_actor_user_id, 'AKSES_USER_DIUBAH', 'user', NEW.id,
       JSON_OBJECT('name', OLD.name, 'email', OLD.email, 'role', OLD.role, 'status', OLD.status),
       JSON_OBJECT('name', NEW.name, 'email', NEW.email, 'role', NEW.role, 'status', NEW.status),
       CONCAT('Akses ', NEW.email, ' diperbarui.'));
  END IF;
END$$

CREATE TRIGGER audit_user_access_delete
BEFORE DELETE ON users
FOR EACH ROW
BEGIN
  INSERT INTO audit_trails
    (actor_user_id, action, entity_type, entity_id, previous_value, new_value, note)
  VALUES
    (@audit_actor_user_id, 'AKSES_USER_DIHAPUS', 'user', OLD.id,
     JSON_OBJECT('name', OLD.name, 'email', OLD.email, 'role', OLD.role, 'status', OLD.status),
     NULL, CONCAT('Akses ', OLD.email, ' dihapus.'));
END$$

CREATE TRIGGER audit_role_update
AFTER UPDATE ON access_roles
FOR EACH ROW
BEGIN
  INSERT INTO audit_trails
    (actor_user_id, action, entity_type, entity_id, previous_value, new_value, note)
  VALUES
    (@audit_actor_user_id, 'ROLE_DIUBAH', 'access_role', NEW.id,
     JSON_OBJECT('role_key', OLD.role_key, 'role_name', OLD.role_name, 'permissions', OLD.permissions, 'is_active', OLD.is_active),
     JSON_OBJECT('role_key', NEW.role_key, 'role_name', NEW.role_name, 'permissions', NEW.permissions, 'is_active', NEW.is_active),
     CONCAT('Role ', NEW.role_key, ' diperbarui.'));
END$$

CREATE TRIGGER audit_pendaftar_validation_update
AFTER UPDATE ON pendaftar
FOR EACH ROW
BEGIN
  IF NOT (OLD.status_validasi_admin <=> NEW.status_validasi_admin)
     OR NOT (OLD.catatan_admin <=> NEW.catatan_admin) THEN
    INSERT INTO audit_trails
      (actor_user_id, action, entity_type, entity_id, previous_value, new_value, note)
    VALUES
      (@audit_actor_user_id, 'VALIDASI_PENDAFTAR', 'pendaftar', NEW.id,
       JSON_OBJECT('status_validasi_admin', OLD.status_validasi_admin, 'catatan_admin', OLD.catatan_admin),
       JSON_OBJECT('status_validasi_admin', NEW.status_validasi_admin, 'catatan_admin', NEW.catatan_admin),
       NEW.catatan_admin);
  END IF;
END$$

CREATE TRIGGER audit_document_verification_update
AFTER UPDATE ON dokumen
FOR EACH ROW
BEGIN
  IF NOT (OLD.status_verifikasi <=> NEW.status_verifikasi)
     OR NOT (OLD.catatan_admin <=> NEW.catatan_admin) THEN
    INSERT INTO audit_trails
      (actor_user_id, action, entity_type, entity_id, peserta_id, previous_value, new_value, note)
    VALUES
      (@audit_actor_user_id, 'VERIFIKASI_DOKUMEN', 'dokumen', NEW.id, NEW.peserta_id,
       JSON_OBJECT('status_verifikasi', OLD.status_verifikasi, 'catatan_admin', OLD.catatan_admin),
       JSON_OBJECT('status_verifikasi', NEW.status_verifikasi, 'catatan_admin', NEW.catatan_admin),
       NEW.catatan_admin);
  END IF;
END$$

CREATE TRIGGER audit_verification_result_update
AFTER UPDATE ON status_verifikasi_berkas
FOR EACH ROW
BEGIN
  IF NOT (OLD.status_akhir_berkas <=> NEW.status_akhir_berkas)
     OR NOT (OLD.is_posted <=> NEW.is_posted)
     OR NOT (OLD.catatan_verifikasi <=> NEW.catatan_verifikasi) THEN
    INSERT INTO audit_trails
      (actor_user_id, action, entity_type, entity_id, peserta_id, previous_value, new_value, note)
    VALUES
      (@audit_actor_user_id, 'REKAP_VERIFIKASI_BERKAS', 'status_verifikasi_berkas', NEW.id, NEW.peserta_id,
       JSON_OBJECT('status_akhir_berkas', OLD.status_akhir_berkas, 'is_posted', OLD.is_posted, 'catatan_verifikasi', OLD.catatan_verifikasi),
       JSON_OBJECT('status_akhir_berkas', NEW.status_akhir_berkas, 'is_posted', NEW.is_posted, 'catatan_verifikasi', NEW.catatan_verifikasi),
       NEW.catatan_verifikasi);
  END IF;
END$$

CREATE TRIGGER audit_selection_result_update
AFTER UPDATE ON status_seleksi
FOR EACH ROW
BEGIN
  IF NOT (OLD.status_seleksi <=> NEW.status_seleksi)
     OR NOT (OLD.is_posted <=> NEW.is_posted)
     OR NOT (OLD.catatan_admin <=> NEW.catatan_admin) THEN
    INSERT INTO audit_trails
      (actor_user_id, action, entity_type, entity_id, peserta_id, previous_value, new_value, note)
    VALUES
      (@audit_actor_user_id, 'STATUS_SELEKSI_DIUBAH', 'status_seleksi', NEW.id, NEW.peserta_id,
       JSON_OBJECT('status_seleksi', OLD.status_seleksi, 'is_posted', OLD.is_posted, 'catatan_admin', OLD.catatan_admin),
       JSON_OBJECT('status_seleksi', NEW.status_seleksi, 'is_posted', NEW.is_posted, 'catatan_admin', NEW.catatan_admin),
       NEW.catatan_admin);
  END IF;
END$$

CREATE TRIGGER audit_announcement_update
AFTER UPDATE ON pengumuman
FOR EACH ROW
BEGIN
  IF NOT (OLD.judul <=> NEW.judul) OR NOT (OLD.is_active <=> NEW.is_active)
     OR NOT (OLD.tanggal_publikasi <=> NEW.tanggal_publikasi) THEN
    INSERT INTO audit_trails
      (actor_user_id, action, entity_type, entity_id, previous_value, new_value, note)
    VALUES
      (@audit_actor_user_id, 'PENGUMUMAN_DIUBAH', 'pengumuman', NEW.id,
       JSON_OBJECT('judul', OLD.judul, 'is_active', OLD.is_active, 'tanggal_publikasi', OLD.tanggal_publikasi),
       JSON_OBJECT('judul', NEW.judul, 'is_active', NEW.is_active, 'tanggal_publikasi', NEW.tanggal_publikasi),
       CONCAT('Pengumuman ', NEW.id, ' diperbarui.'));
  END IF;
END$$
DELIMITER ;

-- Seed data dari folder /data.
-- Password masih dummy seperti prototype. Untuk production, simpan hash password.

INSERT INTO access_roles (id, role_key, role_name, description, permissions, is_active, is_system) VALUES
(1, 'peserta', 'Peserta', 'Pendaftaran, upload dokumen, status pribadi, dan pengumuman.', JSON_ARRAY('register', 'upload_document', 'view_own_status', 'view_published_announcement'), 1, 1),
(2, 'verificator', 'Verificator', 'Verifikasi berkas dan posting hasil validasi.', JSON_ARRAY('view_verificator_dashboard', 'verify_document', 'post_validation_result'), 1, 1),
(3, 'administrator', 'Administrator / Reviewer', 'Administrasi pendaftar, verifikasi, hasil, pengumuman, dan audit.', JSON_ARRAY('view_admin_dashboard', 'manage_applicant', 'validate_applicant', 'verify_document', 'manage_registration_status', 'manage_validation_result', 'post_validation_result', 'manage_announcement', 'view_audit'), 1, 1),
(4, 'manager', 'Manager', 'Pengelolaan seluruh role, akses pengguna, dan audit trail.', JSON_ARRAY('view_manager_dashboard', 'view_users', 'create_user', 'update_user', 'update_user_status', 'delete_user', 'create_role', 'update_role', 'disable_role', 'delete_role', 'view_audit'), 1, 1);

INSERT INTO users (id, name, email, password, role, status, created_at) VALUES
(1, 'Admin BAJA', 'admin@baja.test', '123456', 'administrator', 'Aktif', '2024-01-01 08:00:00'),
(2, 'Andi Saputra', 'andi@baja.test', '123456', 'peserta', 'Akses Disetujui', '2024-02-10 10:30:00'),
(3, 'Siti Nurhaliza', 'siti@baja.test', '123456', 'peserta', 'Akses Disetujui', '2024-02-15 14:20:00');

INSERT INTO users (id, name, email, password, role, status, created_at) VALUES
(4, 'Verificator BAJA', 'verificator@baja.test', '123456', 'verificator', 'Aktif', '2024-01-01 08:05:00'),
(5, 'Manager BAJA', 'manager@baja.test', '123456', 'manager', 'Aktif', '2024-01-01 08:10:00');

INSERT INTO pendaftar
(id, nama_lengkap, nik, email, no_hp, id_orang_tua_bn, nama_orang_tua, jenjang_pendidikan, asal_sekolah_universitas, status_kepegawaian, alamat, status_validasi_admin, catatan_admin, tanggal_daftar)
VALUES
(1, 'Andi Saputra', '32071999003456', 'andi@baja.test', '081234567890', '12345678', 'Bambang Saputra', 'S1', 'Universitas Indonesia', 'Aktif', 'Jl. Merdeka No. 123, Jakarta Pusat, DKI Jakarta', 'Akses Disetujui', 'Data lengkap dan sesuai dengan dokumen', '2024-02-10 10:30:00'),
(2, 'Siti Nurhaliza', '33081998005678', 'siti@baja.test', '082567890123', '87654321', 'Rahmawati Hasan', 'Diploma', 'Institut Teknologi Bandung', 'Pensiun', 'Jl. Gatot Subroto No. 456, Bandung, Jawa Barat', 'Akses Disetujui', 'Berkas lengkap', '2024-02-15 14:20:00'),
(3, 'Budi Hermawan', '34051997001234', 'budi.hermawan@email.test', '081987654321', '11223344', 'Agus Hermawan', 'S1', 'Universitas Gadjah Mada', 'Aktif', 'Jl. Diponegoro No. 789, Yogyakarta, DI Yogyakarta', 'Menunggu Validasi Admin', 'Menunggu verifikasi dokumen', '2024-02-20 11:45:00'),
(4, 'Dewi Lestari', '35021996007890', 'dewi.lestari@email.test', '082123456789', '55667788', 'Sri Lestari', 'S1', 'Universitas Airlangga', 'Aktif', 'Jl. Ahmad Yani No. 321, Surabaya, Jawa Timur', 'Menunggu Validasi Admin', '', '2024-02-22 09:20:00'),
(5, 'Eka Putri Wijaya', '36121995003456', 'eka.putri@email.test', '083456789012', '99887766', 'Wijaya Kusuma', 'Diploma', 'Universitas Diponegoro', 'Pensiun', 'Jl. Jenderal Sudirman No. 100, Semarang, Jawa Tengah', 'Akses Disetujui', 'Dokumen sudah dicek dengan baik', '2024-02-25 13:30:00'),
(6, 'Fajar Rahman', '37091994005678', 'fajar.rahman@email.test', '081234512345', '44332211', 'Abdul Rahman', 'SMU', 'Universitas Sebelas Maret', 'Aktif', 'Jl. Veteran No. 456, Solo, Jawa Tengah', 'Akses Ditolak', 'Data tidak lengkap sesuai requirement', '2024-02-28 15:45:00'),
(7, 'Gita Santoso', '38031993001234', 'gita.santoso@email.test', '082789456123', '77554433', 'Santoso Pratama', 'S1', 'Universitas Hasanuddin', 'Aktif', 'Jl. Ratulangi No. 789, Makassar, Sulawesi Selatan', 'Menunggu Validasi Admin', '', '2024-03-02 08:15:00'),
(8, 'Hendra Wijaya', '39071992007890', 'hendra.wijaya@email.test', '083012345678', '22114455', 'Rudi Wijaya', 'Diploma', 'Universitas Andalas', 'Pensiun', 'Jl. Ahmad Yani No. 234, Padang, Sumatera Barat', 'Akses Disetujui', 'Semua dokumen valid', '2024-03-05 10:30:00'),
(9, 'Ira Kusuma', '32051991003456', 'ira.kusuma@email.test', '082234567890', '66778899', 'Kusuma Wardani', 'SMU', 'Universitas Riau', 'Aktif', 'Jl. HR Soebrantas No. 155, Pekanbaru, Riau', 'Menunggu Validasi Admin', 'Proses verifikasi berlangsung', '2024-03-08 14:00:00'),
(10, 'Joko Sutrisno', '33061990005678', 'joko.sutrisno@email.test', '081567890234', '33665544', 'Sutrisno Hadi', 'S1', 'Universitas Sriwijaya', 'Pensiun', 'Jl. Palembang-Prabumulih No. 789, Palembang, Sumatera Selatan', 'Akses Disetujui', 'Dokumen lengkap dan terverifikasi', '2024-03-10 16:45:00'),
(11, 'Karina Mendez', '34081989001234', 'karina.mendez@email.test', '082890123456', '88996655', 'Marta Mendez', 'Diploma', 'Universitas Brawwijaya', 'Aktif', 'Jl. Veteran No. 912, Malang, Jawa Timur', 'Menunggu Validasi Admin', 'Menunggu dokumen tambahan', '2024-03-12 09:00:00');

UPDATE pendaftar SET ipk = CASE id
  WHEN 1 THEN 3.25 WHEN 2 THEN 3.62 WHEN 3 THEN 3.41 WHEN 4 THEN 3.55
  WHEN 5 THEN 3.18 WHEN 6 THEN 3.05 WHEN 7 THEN 3.73 WHEN 8 THEN 3.29
  WHEN 9 THEN 3.34 WHEN 10 THEN 3.47 WHEN 11 THEN 3.66 ELSE ipk END;

INSERT INTO peserta
(id, user_id, nama_lengkap, nik, email, no_hp, id_orang_tua_bn, nama_orang_tua, jenjang_pendidikan, asal_sekolah_universitas, status_kepegawaian, alamat, status_akses, status_upload_berkas, status_verifikasi, status_seleksi, catatan_admin, tanggal_daftar, tanggal_updated)
VALUES
(1, 2, 'Andi Saputra', '32071999003456', 'andi@baja.test', '081234567890', '12345678', 'Bambang Saputra', 'S1', 'Universitas Indonesia', 'Aktif', 'Jl. Merdeka No. 123, Jakarta Pusat, DKI Jakarta', 'Akses Disetujui', 'Menunggu Verifikasi', 'Menunggu Verifikasi', 'Dalam Seleksi', 'Data lengkap dan sesuai', '2024-02-10 10:30:00', '2024-02-20 09:15:00'),
(2, 3, 'Siti Nurhaliza', '33081998005678', 'siti@baja.test', '082567890123', '87654321', 'Rahmawati Hasan', 'Diploma', 'Institut Teknologi Bandung', 'Pensiun', 'Jl. Gatot Subroto No. 456, Bandung, Jawa Barat', 'Akses Disetujui', 'Belum Upload', 'Belum Upload', 'Belum Diproses', 'Menunggu upload dokumen', '2024-02-15 14:20:00', '2024-02-15 14:20:00');

UPDATE peserta p
JOIN pendaftar pd ON pd.email = p.email
SET p.pendaftar_id = pd.id, p.ipk = pd.ipk;

INSERT INTO dokumen
(id, peserta_id, jenis_dokumen, nama_file, status_upload, status_verifikasi, catatan_admin, tanggal_upload, tanggal_verifikasi)
VALUES
(1, 1, 'KTP/Kartu Pelajar', 'andi_ktp.pdf', 'Menunggu Verifikasi', 'Valid', 'KTP valid dan jelas', '2024-02-20 08:00:00', '2024-02-21 10:30:00'),
(2, 1, 'BN Orang Tua', 'andi_bn_orang_tua.pdf', 'Menunggu Verifikasi', 'Valid', 'BN sesuai dengan KTP', '2024-02-20 08:15:00', '2024-02-21 10:45:00'),
(3, 1, 'Kartu Keluarga', 'andi_kk.pdf', 'Menunggu Verifikasi', 'Perlu Perbaikan', 'Kartu Keluarga kurang jelas, mohon upload ulang', '2024-02-20 08:30:00', '2024-02-21 11:00:00'),
(4, 1, 'Surat Keterangan Aktif Kuliah', 'andi_aktif_kuliah.pdf', 'Menunggu Verifikasi', 'Valid', 'Surat keterangan sah dari universitas', '2024-02-20 08:45:00', '2024-02-21 11:15:00'),
(5, 1, 'Transkrip Nilai', 'andi_transkrip.pdf', 'Menunggu Verifikasi', 'Valid', 'IPK 3.25, sesuai kriteria minimal', '2024-02-20 09:00:00', '2024-02-21 11:30:00'),
(6, 2, 'KTP/Kartu Pelajar', 'siti_ktp.pdf', 'Belum Upload', 'Belum Upload', '', NULL, NULL),
(7, 2, 'BN Orang Tua', 'siti_bn_orang_tua.pdf', 'Belum Upload', 'Belum Upload', '', NULL, NULL),
(8, 2, 'Kartu Keluarga', 'siti_kk.pdf', 'Belum Upload', 'Belum Upload', '', NULL, NULL),
(9, 2, 'Surat Keterangan Aktif Kuliah', 'siti_aktif_kuliah.pdf', 'Belum Upload', 'Belum Upload', '', NULL, NULL),
(10, 2, 'Transkrip Nilai', 'siti_transkrip.pdf', 'Belum Upload', 'Belum Upload', '', NULL, NULL),
(11, 1, 'Akreditasi Sekolah/Universitas', 'andi_akreditasi_universitas.pdf', 'Menunggu Verifikasi', 'Valid', 'Akreditasi institusi masih berlaku', '2024-02-20 09:15:00', '2024-02-21 11:45:00'),
(12, 1, 'Nomor Rekening Bank', 'andi_rekening_bank.png', 'Menunggu Verifikasi', 'Menunggu Verifikasi', '', '2024-02-20 09:30:00', NULL),
(13, 1, 'Status Kepegawaian', 'andi_surat_aktif_bekerja.pdf', 'Menunggu Verifikasi', 'Valid', 'Surat keterangan aktif bekerja sesuai status pendaftaran', '2024-02-20 09:45:00', '2024-02-21 12:00:00'),
(14, 2, 'Akreditasi Sekolah/Universitas', 'siti_akreditasi_universitas.pdf', 'Belum Upload', 'Belum Upload', '', NULL, NULL),
(15, 2, 'Nomor Rekening Bank', 'siti_rekening_bank.png', 'Belum Upload', 'Belum Upload', '', NULL, NULL),
(16, 2, 'Status Kepegawaian', 'siti_surat_pensiun.pdf', 'Belum Upload', 'Belum Upload', '', NULL, NULL);

INSERT INTO status_seleksi
(id, peserta_id, status_seleksi, catatan_admin, is_posted, posted_at, tanggal_updated)
VALUES
(1, 1, 'Dalam Seleksi', 'Sedang dalam tahap seleksi merit', 0, NULL, '2024-02-21 15:30:00'),
(2, 2, 'Belum Diproses', 'Menunggu dokumen lengkap sebelum seleksi', 0, NULL, '2024-02-15 14:20:00');

INSERT INTO status_verifikasi_berkas
(id, peserta_id, total_dokumen, dokumen_valid, dokumen_tidak_valid, dokumen_perlu_perbaikan, status_akhir_berkas, catatan_verifikasi, is_posted, posted_at, tanggal_updated)
VALUES
(1, 1, 8, 6, 0, 1, 'Perlu Perbaikan', 'Kartu Keluarga perlu di-upload ulang dengan kualitas lebih baik. Nomor rekening bank masih menunggu verifikasi.', 0, NULL, '2024-02-21 15:45:00'),
(2, 2, 8, 0, 0, 0, 'Menunggu Upload', 'Berkas belum diunggah', 0, NULL, '2024-02-15 14:20:00');

INSERT INTO pengumuman
(id, judul, isi, tanggal_publikasi, is_active, tanggal_updated)
VALUES
(1, 'Pembukaan Pendaftaran Beasiswa BAJA Tahun 2024', 'Dengan ini kami dengan senang hati mengumumkan bahwa pendaftaran Beasiswa BAJA Tahun 2024 telah dibuka. Peserta dapat mendaftar mulai tanggal 1 Februari 2024 hingga 31 Maret 2024. Silakan kunjungi portal pendaftaran kami untuk informasi lebih lanjut.', '2024-02-01 08:00:00', 1, '2024-02-01 08:00:00'),
(2, 'Jadwal Verifikasi Dokumen Peserta', 'Proses verifikasi dokumen akan dilakukan secara bertahap mulai minggu pertama Maret 2024. Peserta yang sudah mengupload dokumen akan mendapat notifikasi status verifikasi melalui email. Jika terdapat dokumen yang kurang, peserta diharapkan dapat upload ulang secepatnya.', '2024-02-15 10:30:00', 1, '2024-02-15 10:30:00'),
(3, 'Pengumuman Hasil Seleksi Administrasi', 'Hasil seleksi administrasi akan diumumkan pada tanggal 15 Maret 2024. Peserta dapat melihat hasil melalui dashboard pribadi mereka. Bagi peserta yang lolos administrasi akan dilanjutkan ke tahap seleksi merit. Terima kasih atas partisipasi semua peserta.', '2024-02-20 14:00:00', 1, '2024-02-20 14:00:00'),
(4, 'Reminder: Batas Akhir Upload Dokumen', 'Ini adalah pengingat untuk semua peserta yang belum mengupload dokumen. Batas akhir upload dokumen adalah 25 Maret 2024. Dokumen yang dikirim setelah tanggal tersebut akan dianggap tidak memenuhi syarat. Segera upload dokumen Anda sekarang juga!', '2024-03-01 09:00:00', 1, '2024-03-01 09:00:00'),
(5, 'Maintenance Sistem Portal', 'Sistem portal pendaftaran akan menjalani maintenance pada hari Minggu, 10 Maret 2024 jam 23:00 - 05:00 WIB. Selama maintenance, peserta tidak dapat mengakses portal. Kami mohon maaf atas ketidaknyamanannya.', '2024-03-05 11:30:00', 0, '2024-03-05 11:30:00');

INSERT INTO app_settings (setting_key, setting_value, description) VALUES
('registration_enabled', 'true', 'Kontrol aktif/nonaktif pendaftaran peserta baru.');

-- =========================================================
-- CRUD QUERY EXAMPLES
-- =========================================================

-- 1. AUTH / USERS
-- Create user peserta.
INSERT INTO users (name, email, password, role, status)
VALUES ('Nama Peserta Baru', 'peserta.baru@baja.test', '123456', 'peserta', 'Menunggu Validasi Admin');

-- Read user login.
SELECT id, name, email, role, status
FROM users
WHERE email = 'admin@baja.test'
  AND password = '123456'
LIMIT 1;

-- Update user status.
UPDATE users
SET status = 'Akses Disetujui'
WHERE id = 2;

-- Delete user yang belum dipakai peserta.
DELETE FROM users
WHERE id = 99;

-- Daftar user untuk Kelola Role Manager, urut Manager, Administrator, Verificator, Peserta.
SET @user_search = '';
SET @user_role = NULL;
SELECT u.id, u.name, u.email, u.role, ar.role_name, u.status,
       u.created_at, u.updated_at
FROM users AS u
JOIN access_roles AS ar ON ar.role_key = u.role
WHERE (@user_role IS NULL OR u.role = @user_role)
  AND (
    @user_search = ''
    OR u.name LIKE CONCAT('%', @user_search, '%')
    OR u.email LIKE CONCAT('%', @user_search, '%')
  )
ORDER BY FIELD(u.role, 'manager', 'administrator', 'verificator', 'peserta'), u.name ASC
LIMIT 500 OFFSET 0;

-- Aktif/nonaktif akses user. Jangan izinkan Manager menonaktifkan akun sendiri.
SET @manager_user_id = 5;
SET @target_user_id = 4;
UPDATE users
SET status = 'Nonaktif'
WHERE id = @target_user_id
  AND id <> @manager_user_id;

UPDATE users
SET status = CASE WHEN role = 'peserta' THEN 'Akses Disetujui' ELSE 'Aktif' END
WHERE id = @target_user_id;

-- Edit identitas dan role user.
UPDATE users
SET name = 'Verificator BAJA Utama', email = 'verificator@baja.test', role = 'verificator'
WHERE id = @target_user_id
  AND EXISTS (
    SELECT 1 FROM access_roles AS ar
    WHERE ar.role_key = 'verificator' AND ar.is_active = 1
  );

-- Hapus akses secara fisik hanya untuk user yang tidak terikat profil peserta
-- dan bukan akun Manager yang sedang digunakan. Akun terikat dinonaktifkan.
SET @delete_user_id = 99;
UPDATE users AS u
LEFT JOIN peserta AS p ON p.user_id = u.id
SET u.status = 'Nonaktif'
WHERE u.id = @delete_user_id
  AND u.id <> @manager_user_id
  AND p.id IS NOT NULL;

DELETE u
FROM users AS u
LEFT JOIN peserta AS p ON p.user_id = u.id
WHERE u.id = @delete_user_id
  AND u.id <> @manager_user_id
  AND p.id IS NULL;

-- 2. PENDAFTAR / REGISTRASI
-- Create pendaftar dari form register.
INSERT INTO pendaftar
(nama_lengkap, nik, email, no_hp, id_orang_tua_bn, nama_orang_tua, jenjang_pendidikan, asal_sekolah_universitas, ipk, status_kepegawaian, alamat)
VALUES
('Calon Peserta Baru', '32100000000001', 'calon@baja.test', '081200000001', '12340001', 'Nama Orang Tua Calon', 'S1', 'Universitas Contoh', 3.50, 'Aktif', 'Alamat lengkap calon peserta');

-- Read semua pendaftar dengan search dan filter status.
SELECT *
FROM pendaftar
WHERE (nama_lengkap LIKE CONCAT('%', 'andi', '%')
   OR nik LIKE CONCAT('%', 'andi', '%')
   OR email LIKE CONCAT('%', 'andi', '%'))
  AND status_validasi_admin = 'Akses Disetujui'
ORDER BY tanggal_daftar DESC;

-- Update validasi admin: setujui akses.
UPDATE pendaftar
SET status_validasi_admin = 'Akses Disetujui',
    catatan_admin = 'Data lengkap dan akses disetujui.',
    validated_at = NOW()
WHERE id = 3;

-- Update validasi admin: tolak akses.
UPDATE pendaftar
SET status_validasi_admin = 'Akses Ditolak',
    catatan_admin = 'Data belum sesuai requirement.',
    validated_at = NOW()
WHERE id = 4;

-- Delete pendaftar dummy.
DELETE FROM pendaftar
WHERE id = 99;

-- 3. PESERTA
-- Create peserta setelah pendaftar disetujui.
INSERT INTO peserta
(user_id, pendaftar_id, nama_lengkap, nik, email, no_hp, id_orang_tua_bn, nama_orang_tua, jenjang_pendidikan, asal_sekolah_universitas, ipk, status_kepegawaian, alamat, status_akses, tanggal_daftar)
SELECT
  u.id,
  p.id,
  p.nama_lengkap,
  p.nik,
  p.email,
  p.no_hp,
  p.id_orang_tua_bn,
  p.nama_orang_tua,
  p.jenjang_pendidikan,
  p.asal_sekolah_universitas,
  p.ipk,
  p.status_kepegawaian,
  p.alamat,
  'Akses Disetujui',
  p.tanggal_daftar
FROM pendaftar p
JOIN users u ON u.email = p.email
WHERE p.id = 3;

-- Read profil peserta berdasarkan akun login.
SELECT p.*
FROM peserta p
WHERE p.user_id = 2
LIMIT 1;

-- Update profil peserta.
UPDATE peserta
SET no_hp = '081299999999',
    alamat = 'Alamat peserta yang diperbarui',
    tanggal_updated = NOW()
WHERE id = 1;

-- Delete peserta beserta dokumen/status karena relasi ON DELETE CASCADE.
DELETE FROM peserta
WHERE id = 99;

-- 4. UPLOAD DAN VERIFIKASI DOKUMEN
-- Create slot dokumen peserta baru.
-- Aman dijalankan ulang: jika slot peserta + jenis dokumen sudah ada,
-- query tidak membuat duplikasi dan data lama tetap dipertahankan.
INSERT INTO dokumen (peserta_id, jenis_dokumen, nama_file, status_upload, status_verifikasi)
VALUES
(1, 'KTP/Kartu Pelajar', NULL, 'Belum Upload', 'Belum Upload'),
(1, 'BN Orang Tua', NULL, 'Belum Upload', 'Belum Upload'),
(1, 'Kartu Keluarga', NULL, 'Belum Upload', 'Belum Upload'),
(1, 'Surat Keterangan Aktif Kuliah', NULL, 'Belum Upload', 'Belum Upload'),
(1, 'Transkrip Nilai', NULL, 'Belum Upload', 'Belum Upload'),
(1, 'Akreditasi Sekolah/Universitas', NULL, 'Belum Upload', 'Belum Upload'),
(1, 'Nomor Rekening Bank', NULL, 'Belum Upload', 'Belum Upload'),
(1, 'Status Kepegawaian', NULL, 'Belum Upload', 'Belum Upload')
ON DUPLICATE KEY UPDATE
  id = LAST_INSERT_ID(id);

-- Read dokumen peserta.
SELECT *
FROM dokumen
WHERE peserta_id = 1
ORDER BY FIELD(
  jenis_dokumen,
  'KTP/Kartu Pelajar',
  'BN Orang Tua',
  'Kartu Keluarga',
  'Surat Keterangan Aktif Kuliah',
  'Transkrip Nilai',
  'Akreditasi Sekolah/Universitas',
  'Nomor Rekening Bank',
  'Status Kepegawaian'
);

-- Update simulasi upload berkas peserta.
UPDATE dokumen
SET nama_file = 'upload_ktp_baru.pdf',
    status_upload = 'Menunggu Verifikasi',
    status_verifikasi = 'Menunggu Verifikasi',
    catatan_admin = '',
    tanggal_upload = NOW()
WHERE peserta_id = 1
  AND jenis_dokumen = 'KTP/Kartu Pelajar';

-- Update verifikasi dokumen oleh admin.
UPDATE dokumen
SET status_verifikasi = 'Valid',
    status_upload = 'Menunggu Verifikasi',
    catatan_admin = 'Dokumen valid dan terbaca jelas.',
    tanggal_verifikasi = NOW()
WHERE id = 1;

-- Delete dokumen.
DELETE FROM dokumen
WHERE id = 99;

-- 5. REKAP STATUS VERIFIKASI BERKAS
-- Create rekap verifikasi peserta.
INSERT INTO status_verifikasi_berkas
(peserta_id, total_dokumen, dokumen_valid, dokumen_tidak_valid, dokumen_perlu_perbaikan, status_akhir_berkas, catatan_verifikasi)
VALUES
(1, 8, 0, 0, 0, 'Menunggu Verifikasi', 'Menunggu pemeriksaan admin.')
ON DUPLICATE KEY UPDATE
  id = LAST_INSERT_ID(id);

-- Read rekap yang boleh tampil ke peserta hanya jika sudah posted.
SELECT *
FROM status_verifikasi_berkas
WHERE peserta_id = 1
  AND is_posted = 1
LIMIT 1;

-- Update rekap dari hasil dokumen.
UPDATE status_verifikasi_berkas svb
JOIN (
  SELECT
    peserta_id,
    COUNT(*) AS total_dokumen,
    SUM(status_verifikasi = 'Valid') AS dokumen_valid,
    SUM(status_verifikasi = 'Tidak Valid') AS dokumen_tidak_valid,
    SUM(status_verifikasi = 'Perlu Perbaikan') AS dokumen_perlu_perbaikan
  FROM dokumen
  WHERE peserta_id = 1
  GROUP BY peserta_id
) d ON d.peserta_id = svb.peserta_id
SET svb.total_dokumen = d.total_dokumen,
    svb.dokumen_valid = d.dokumen_valid,
    svb.dokumen_tidak_valid = d.dokumen_tidak_valid,
    svb.dokumen_perlu_perbaikan = d.dokumen_perlu_perbaikan,
    svb.status_akhir_berkas = CASE
      WHEN d.dokumen_tidak_valid > 0 THEN 'Tidak Valid'
      WHEN d.dokumen_perlu_perbaikan > 0 THEN 'Perlu Perbaikan'
      WHEN d.dokumen_valid = d.total_dokumen THEN 'Valid'
      ELSE 'Menunggu Verifikasi'
    END,
    svb.tanggal_updated = NOW()
WHERE svb.peserta_id = 1;

-- Posting hasil verifikasi berkas.
UPDATE status_verifikasi_berkas
SET is_posted = 1,
    posted_at = NOW()
WHERE peserta_id = 1;

-- Delete rekap.
DELETE FROM status_verifikasi_berkas
WHERE peserta_id = 99;

-- 6. STATUS SELEKSI
-- Create status seleksi peserta.
INSERT INTO status_seleksi (peserta_id, status_seleksi, catatan_admin)
VALUES (1, 'Belum Diproses', 'Menunggu proses seleksi.')
ON DUPLICATE KEY UPDATE
  id = LAST_INSERT_ID(id);

-- Read status seleksi admin.
SELECT ss.*, p.nama_lengkap, p.email
FROM status_seleksi ss
JOIN peserta p ON p.id = ss.peserta_id
ORDER BY ss.tanggal_updated DESC;

-- Read status seleksi peserta hanya jika sudah posted.
SELECT *
FROM status_seleksi
WHERE peserta_id = 1
  AND is_posted = 1
LIMIT 1;

-- Update status seleksi tanpa posting.
UPDATE status_seleksi
SET status_seleksi = 'Dalam Seleksi',
    catatan_admin = 'Sedang dalam tahap seleksi merit.',
    is_posted = 0,
    posted_at = NULL,
    tanggal_updated = NOW()
WHERE peserta_id = 1;

-- Posting hasil satu peserta.
UPDATE status_seleksi
SET is_posted = 1,
    posted_at = NOW(),
    tanggal_updated = NOW()
WHERE peserta_id = 1;

-- Posting semua hasil.
UPDATE status_seleksi
SET is_posted = 1,
    posted_at = NOW(),
    tanggal_updated = NOW()
WHERE is_posted = 0;

-- Delete status seleksi.
DELETE FROM status_seleksi
WHERE peserta_id = 99;

-- 7. PENGUMUMAN
-- Create pengumuman.
INSERT INTO pengumuman (judul, isi, tanggal_publikasi, is_active, tanggal_updated)
VALUES ('Judul Pengumuman Baru', 'Isi pengumuman baru.', NOW(), 1, NOW());

-- Read pengumuman aktif untuk peserta.
SELECT id, judul, isi, tanggal_publikasi
FROM pengumuman
WHERE is_active = 1
ORDER BY tanggal_publikasi DESC;

-- Read semua pengumuman untuk admin.
SELECT *
FROM pengumuman
ORDER BY tanggal_publikasi DESC;

-- Update pengumuman.
UPDATE pengumuman
SET judul = 'Judul Pengumuman Diperbarui',
    isi = 'Isi pengumuman diperbarui.',
    is_active = 1,
    tanggal_updated = NOW()
WHERE id = 1;

-- Nonaktifkan pengumuman.
UPDATE pengumuman
SET is_active = 0,
    tanggal_updated = NOW()
WHERE id = 1;

-- Delete pengumuman.
DELETE FROM pengumuman
WHERE id = 99;

-- 8. KONTROL PENDAFTARAN
-- Read status pendaftaran.
SELECT setting_value AS registration_enabled
FROM app_settings
WHERE setting_key = 'registration_enabled';

-- Aktifkan pendaftaran. UPSERT memastikan setting tetap dibuat jika belum ada.
INSERT INTO app_settings (setting_key, setting_value, description)
VALUES ('registration_enabled', 'true', 'Kontrol aktif/nonaktif pendaftaran peserta baru.')
ON DUPLICATE KEY UPDATE
  setting_value = VALUES(setting_value),
  description = VALUES(description);

-- Nonaktifkan pendaftaran.
INSERT INTO app_settings (setting_key, setting_value, description)
VALUES ('registration_enabled', 'false', 'Kontrol aktif/nonaktif pendaftaran peserta baru.')
ON DUPLICATE KEY UPDATE
  setting_value = VALUES(setting_value),
  description = VALUES(description);

-- 9. DASHBOARD ADMIN
-- Statistik dashboard.
SELECT
  (SELECT COUNT(*) FROM pendaftar) AS total_pendaftar,
  (SELECT COUNT(*) FROM pendaftar WHERE status_validasi_admin = 'Menunggu Validasi Admin') AS pendaftar_menunggu_validasi,
  (SELECT COUNT(*) FROM pendaftar WHERE status_validasi_admin = 'Akses Disetujui') AS akses_disetujui,
  (SELECT COUNT(*) FROM dokumen WHERE status_verifikasi = 'Menunggu Verifikasi') AS dokumen_menunggu_verifikasi,
  (SELECT COUNT(*) FROM dokumen WHERE status_verifikasi = 'Valid') AS dokumen_valid,
  (SELECT COUNT(*) FROM dokumen WHERE status_verifikasi = 'Perlu Perbaikan') AS dokumen_perlu_perbaikan,
  (SELECT COUNT(*) FROM status_seleksi WHERE is_posted = 0) AS hasil_belum_diposting,
  (SELECT COUNT(*) FROM pengumuman WHERE is_active = 1) AS pengumuman_aktif;

-- 9A. DASHBOARD MANAGER (VIEW ONLY)
-- Statistik menggunakan definisi yang sama dengan Dashboard Administrator.
SELECT
  (SELECT COUNT(*) FROM pendaftar) AS total_pendaftar,
  (SELECT COUNT(*) FROM pendaftar WHERE status_validasi_admin = 'Menunggu Validasi Admin') AS pendaftar_menunggu_validasi,
  (SELECT COUNT(*) FROM pendaftar WHERE status_validasi_admin = 'Akses Disetujui') AS akses_disetujui,
  (SELECT COUNT(*) FROM dokumen WHERE status_verifikasi = 'Menunggu Verifikasi') AS dokumen_menunggu_verifikasi,
  (SELECT COUNT(*) FROM dokumen WHERE status_verifikasi = 'Valid') AS dokumen_valid,
  (SELECT COUNT(*) FROM dokumen WHERE status_verifikasi = 'Perlu Perbaikan') AS dokumen_perlu_perbaikan,
  (SELECT COUNT(*) FROM status_seleksi WHERE is_posted = 0) AS hasil_belum_diposting,
  (SELECT COUNT(*) FROM pengumuman WHERE is_active = 1) AS pengumuman_aktif;

-- List peserta dan status seleksi untuk Dashboard Manager; tidak menyediakan query mutasi.
SELECT p.id AS peserta_id, p.nama_lengkap, p.email,
       COALESCE(ss.status_seleksi, 'Belum Diproses') AS status_seleksi,
       COALESCE(ss.is_posted, 0) AS is_posted,
       COALESCE(ss.tanggal_updated, ss.updated_at, p.updated_at) AS tanggal_updated
FROM peserta p
LEFT JOIN status_seleksi ss ON ss.peserta_id = p.id
ORDER BY p.nama_lengkap ASC;

-- 10. DATA VISIBILITY PESERTA
-- Query dashboard peserta: semua data difilter berdasarkan user_id/peserta_id.
SELECT
  p.id AS peserta_id,
  p.nama_lengkap,
  p.nama_orang_tua,
  p.status_akses,
  p.status_upload_berkas,
  svb.status_akhir_berkas,
  svb.is_posted AS verifikasi_is_posted,
  ss.status_seleksi,
  ss.is_posted AS seleksi_is_posted
FROM peserta p
LEFT JOIN status_verifikasi_berkas svb ON svb.peserta_id = p.id
LEFT JOIN status_seleksi ss ON ss.peserta_id = p.id
WHERE p.user_id = 2
LIMIT 1;

-- 11. ACCESS ROLES (KELOLA ROLE MANAGER)
-- Create role non-sistem. role_key sebaiknya immutable setelah dipakai users.
INSERT INTO access_roles
  (role_key, role_name, description, permissions, is_active, is_system)
VALUES
  ('reviewer', 'Reviewer', 'Meninjau data tanpa mengubah hasil.',
   JSON_ARRAY('view_participant', 'view_selection_result'), 1, 0);

-- Read seluruh definisi role beserta jumlah akun.
SELECT ar.id, ar.role_key, ar.role_name, ar.description, ar.permissions,
       ar.is_active, ar.is_system, COUNT(u.id) AS total_users,
       ar.created_at, ar.updated_at
FROM access_roles ar
LEFT JOIN users u ON u.role = ar.role_key
GROUP BY ar.id, ar.role_key, ar.role_name, ar.description, ar.permissions,
         ar.is_active, ar.is_system, ar.created_at, ar.updated_at
ORDER BY ar.is_system DESC, ar.role_name ASC;

-- Update metadata dan permission role.
UPDATE access_roles
SET role_name = 'Reviewer Beasiswa',
    description = 'Meninjau data peserta dan hasil seleksi.',
    permissions = JSON_ARRAY('view_participant', 'view_selection_result'),
    is_active = 1
WHERE role_key = 'reviewer'
  AND is_system = 0;

-- Nonaktifkan role. Akun yang memakai role ini harus ditolak pada middleware login.
UPDATE access_roles
SET is_active = 0
WHERE role_key = 'reviewer'
  AND is_system = 0;

-- Delete hanya role non-sistem yang belum dipakai oleh users.
DELETE ar
FROM access_roles ar
LEFT JOIN users u ON u.role = ar.role_key
WHERE ar.role_key = 'reviewer'
  AND ar.is_system = 0
  AND u.id IS NULL;

-- 12. AUDIT TRAIL (APPEND-ONLY)
-- Set actor pada koneksi yang sama sebelum menjalankan mutasi administratif.
SET @audit_actor_user_id = 1;

-- Read audit trail dengan pencarian, filter aksi, dan pagination.
SET @audit_search = '';
SET @audit_action = NULL;

SELECT at.id, at.occurred_at, at.action, at.entity_type, at.entity_id,
       at.peserta_id, u.name AS actor_name, u.email AS actor_email,
       at.previous_value, at.new_value, at.note, at.ip_address
FROM audit_trails at
LEFT JOIN users u ON u.id = at.actor_user_id
WHERE (@audit_action IS NULL OR at.action = @audit_action)
  AND (
    @audit_search = ''
    OR at.action LIKE CONCAT('%', @audit_search, '%')
    OR at.entity_type LIKE CONCAT('%', @audit_search, '%')
    OR at.note LIKE CONCAT('%', @audit_search, '%')
    OR u.name LIKE CONCAT('%', @audit_search, '%')
    OR u.email LIKE CONCAT('%', @audit_search, '%')
  )
ORDER BY at.occurred_at DESC, at.id DESC
LIMIT 20 OFFSET 0;
-- Backend dapat mengganti nilai LIMIT/OFFSET dengan placeholder prepared statement.

-- Audit trail tidak menyediakan UPDATE/DELETE agar riwayat tetap append-only.

-- 13. TRANSAKSI PERSETUJUAN PENDAFTAR
-- Jalankan sebagai satu transaksi setelah backend memvalidasi input dan otorisasi.
START TRANSACTION;

SET @pendaftar_id = 3;
SET @actor_user_id = 1;
SET @generated_password_hash = '$2b$12$ganti.dengan.hash.password.dari.backend';
SET @audit_actor_user_id = @actor_user_id;

-- Kunci pendaftar agar dua request persetujuan tidak membuat akun ganda.
SELECT id, nama_lengkap, email, status_validasi_admin
FROM pendaftar
WHERE id = @pendaftar_id
FOR UPDATE;

INSERT INTO users (name, email, password, role, status)
SELECT p.nama_lengkap, p.email, @generated_password_hash, 'peserta', 'Akses Disetujui'
FROM pendaftar AS p
WHERE p.id = @pendaftar_id
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  role = 'peserta',
  status = 'Akses Disetujui';

-- Ambil ID secara eksplisit agar kompatibel dengan MySQL/MariaDB di phpMyAdmin.
SET @approved_user_id = (
  SELECT u.id
  FROM users AS u
  JOIN pendaftar AS p ON p.email = u.email
  WHERE p.id = @pendaftar_id
  LIMIT 1
);

INSERT INTO peserta
  (user_id, pendaftar_id, nama_lengkap, nik, email, no_hp,
   id_orang_tua_bn, nama_orang_tua, jenjang_pendidikan,
   asal_sekolah_universitas, ipk, status_kepegawaian, alamat,
   status_akses, tanggal_daftar)
SELECT u.id, p.id, p.nama_lengkap, p.nik, p.email, p.no_hp,
       p.id_orang_tua_bn, p.nama_orang_tua, p.jenjang_pendidikan,
       p.asal_sekolah_universitas, p.ipk, p.status_kepegawaian, p.alamat,
       'Akses Disetujui', p.tanggal_daftar
FROM pendaftar p
JOIN users u ON u.id = @approved_user_id AND u.email = p.email
WHERE p.id = @pendaftar_id
ON DUPLICATE KEY UPDATE
  user_id = VALUES(user_id),
  nama_lengkap = VALUES(nama_lengkap),
  no_hp = VALUES(no_hp),
  alamat = VALUES(alamat),
  status_akses = 'Akses Disetujui';

UPDATE pendaftar
SET status_validasi_admin = 'Akses Disetujui',
    catatan_admin = 'Data lengkap dan akses disetujui.',
    validated_at = NOW()
WHERE id = @pendaftar_id;

COMMIT;
-- Pada kegagalan apa pun, backend wajib menjalankan ROLLBACK pada koneksi yang sama.
