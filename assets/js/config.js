// Global configuration for the BAJA front-end prototype.
const CONFIG = Object.freeze({
  appName: 'Pendaftaran Beasiswa BAJA',
  dataPath: './data/',
  defaultPage: 'public/home.html',
  sessionKey: 'baja_current_user',
  tokenKey: 'baja_api_token',
  sessionTimeout: 24 * 60 * 60 * 1000,

  dataFiles: Object.freeze({
    users: 'users.json',
    peserta: 'peserta.json',
    pendaftar: 'pendaftar.json',
    dokumen: 'dokumen.json',
    statusSeleksi: 'status-seleksi.json',
    statusVerifikasiBerkas: 'status-verifikasi-berkas.json',
    pengumuman: 'pengumuman.json'
  }),

  roles: Object.freeze({
    ADMINISTRATOR: 'administrator',
    VERIFICATOR: 'verificator',
    MANAGER: 'manager',
    PESERTA: 'peserta',
    PUBLIC: 'public'
  }),

  ui: Object.freeze({
    toastDuration: 3000
  }),

  featureFlags: Object.freeze({
    registrationEnabledKey: 'baja_registration_enabled',
    participantUploadEnabledKey: 'baja_participant_upload_enabled'
  }),

  api: Object.freeze({
    baseUrl: 'http://localhost:3000',
    timeout: 15000
  })
});
