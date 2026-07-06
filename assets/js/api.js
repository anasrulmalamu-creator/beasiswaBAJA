// Fetch helpers for the local JSON dummy database.
const API_CACHE = {};
const CACHE_DURATION = 5 * 60 * 1000;

function isCacheValid(cacheKey) {
  const cached = API_CACHE[cacheKey];
  return Boolean(cached && Date.now() - cached.timestamp < CACHE_DURATION);
}

async function getData(fileName) {
  const cacheKey = `data_${fileName}`;
  if (isCacheValid(cacheKey)) return API_CACHE[cacheKey].data;

  const url = `${CONFIG.dataPath}${fileName}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CONFIG.api.timeout);

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} saat membaca ${url}`);
    }

    const data = await response.json();
    if (data === null || data === undefined) {
      throw new Error(`Data ${fileName} kosong atau tidak valid.`);
    }

    API_CACHE[cacheKey] = { data, timestamp: Date.now() };
    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(`Waktu membaca ${fileName} habis.`);
    }
    throw new Error(`Gagal membaca ${fileName}: ${error.message}`);
  } finally {
    clearTimeout(timeoutId);
  }
}

async function getUsers() {
  return getData(CONFIG.dataFiles.users);
}

async function getPeserta() {
  return getData(CONFIG.dataFiles.peserta);
}

async function getPendaftar() {
  return getData(CONFIG.dataFiles.pendaftar);
}

async function getDokumen() {
  return getData(CONFIG.dataFiles.dokumen);
}

async function getStatusSeleksi() {
  return getData(CONFIG.dataFiles.statusSeleksi);
}

async function getStatusVerifikasiBerkas() {
  return getData(CONFIG.dataFiles.statusVerifikasiBerkas);
}

async function getPengumuman() {
  const announcements = await getData(CONFIG.dataFiles.pengumuman);

  try {
    const stored = JSON.parse(localStorage.getItem('baja_announcements') || 'null');
    return Array.isArray(stored) ? stored : announcements;
  } catch (error) {
    console.warn('Data pengumuman LocalStorage tidak valid; menggunakan data JSON.', error);
    return announcements;
  }
}
