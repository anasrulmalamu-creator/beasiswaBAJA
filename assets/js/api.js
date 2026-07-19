// REST API client generated from docs/BAJA_API.postman_collection.json.
class ApiError extends Error {
  constructor(message, status = 0, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

function getApiToken() {
  return localStorage.getItem(CONFIG.tokenKey) || '';
}

function unwrapApiData(payload) {
  return payload?.data ?? payload;
}

function unwrapApiList(payload) {
  const data = unwrapApiData(payload);
  if (Array.isArray(data)) return data;
  return Array.isArray(data?.items) ? data.items : [];
}

function getApiErrorMessage(payload, fallback) {
  if (typeof payload?.message === 'string') return payload.message;
  if (typeof payload?.error === 'string') return payload.error;
  const errors = payload?.errors || payload?.details;
  if (Array.isArray(errors) && errors.length) return errors.map(item => item.message || item.msg || String(item)).join(' ');
  if (errors && typeof errors === 'object') return Object.values(errors).flat().join(' ');
  return fallback;
}

async function apiRequest(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CONFIG.api.timeout);
  const headers = { Accept: 'application/json', ...(options.headers || {}) };
  const token = options.token === undefined ? getApiToken() : options.token;
  if (token) headers.Authorization = `Bearer ${token}`;
  if (options.body !== undefined && !(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';

  try {
    const response = await fetch(`${CONFIG.api.baseUrl}${path}`, {
      method: options.method || 'GET',
      headers,
      body: options.body === undefined || options.body instanceof FormData ? options.body : JSON.stringify(options.body),
      signal: controller.signal
    });
    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json') ? await response.json() : null;
    if (!response.ok) {
      if (response.status === 401 && options.token === undefined) logout?.();
      throw new ApiError(getApiErrorMessage(payload, `Permintaan gagal (HTTP ${response.status}).`), response.status, payload);
    }
    return payload;
  } catch (error) {
    if (error.name === 'AbortError') throw new ApiError('Waktu koneksi ke API habis. Silakan coba kembali.');
    if (error instanceof ApiError) throw error;
    throw new ApiError('API BAJA tidak dapat dihubungi. Pastikan server berjalan di http://localhost:3000.');
  } finally {
    clearTimeout(timeoutId);
  }
}

const healthCheck = async () => unwrapApiData(await apiRequest('/health', { token: '' }));
const getPendaftar = async (params = {}) => unwrapApiList(await apiRequest(`/api/pendaftar?${new URLSearchParams({ page: 1, limit: 100, ...params })}`));
const getPendaftarDetail = async id => unwrapApiData(await apiRequest(`/api/pendaftar/${id}`));
const createPendaftar = async data => unwrapApiData(await apiRequest('/api/pendaftar', { method: 'POST', token: '', body: data }));
const validatePendaftar = async (id, data) => unwrapApiData(await apiRequest(`/api/pendaftar/${id}/validasi`, { method: 'PATCH', body: data }));

const getPeserta = async (params = {}) => {
  if (getCurrentUser?.()?.role === CONFIG.roles.PESERTA) return [await getPesertaMe()];
  return unwrapApiList(await apiRequest(`/api/peserta?${new URLSearchParams({ page: 1, limit: 100, ...params })}`));
};
const getPesertaDetail = async id => unwrapApiData(await apiRequest(`/api/peserta/${id}`));
const getPesertaMe = async () => unwrapApiData(await apiRequest('/api/peserta/me'));
const updatePeserta = async (id, data) => unwrapApiData(await apiRequest(`/api/peserta/${id}`, { method: 'PATCH', body: data }));

const getDokumenByPeserta = async id => unwrapApiList(await apiRequest(`/api/dokumen/peserta/${id}`));
const getDokumen = async () => {
  const peserta = await getPeserta();
  const groups = await Promise.all(peserta.map(item => getDokumenByPeserta(item.id)));
  return groups.flat();
};
const uploadDokumen = async (id, namaFile) => unwrapApiData(await apiRequest(`/api/dokumen/${id}/upload`, { method: 'PATCH', body: { nama_file: namaFile } }));
const verifyDokumen = async (id, data) => unwrapApiData(await apiRequest(`/api/dokumen/${id}/verifikasi`, { method: 'PATCH', body: data }));

const getStatusVerifikasiBerkas = async () => {
  if (getCurrentUser?.()?.role === CONFIG.roles.PESERTA) {
    const record = await getVerifikasiBerkasMe();
    return record ? [record] : [];
  }
  return unwrapApiList(await apiRequest('/api/verifikasi-berkas'));
};
const getVerifikasiBerkasDetail = async id => unwrapApiData(await apiRequest(`/api/verifikasi-berkas/${id}`));
const recalculateVerifikasiBerkas = async id => unwrapApiData(await apiRequest(`/api/verifikasi-berkas/${id}/rekap`, { method: 'PATCH' }));
const postVerifikasiBerkas = async (id, isPosted = true) => unwrapApiData(await apiRequest(`/api/verifikasi-berkas/${id}/posting`, { method: 'PATCH', body: { is_posted: isPosted } }));
const getVerifikasiBerkasMe = async () => unwrapApiData(await apiRequest('/api/verifikasi-berkas/me'));

const getStatusSeleksi = async () => {
  if (getCurrentUser?.()?.role === CONFIG.roles.PESERTA) {
    const record = await getStatusSeleksiMe();
    return record ? [record] : [];
  }
  return unwrapApiList(await apiRequest('/api/status-seleksi?page=1&limit=100'));
};
const updateStatusSeleksi = async (id, data) => unwrapApiData(await apiRequest(`/api/status-seleksi/${id}`, { method: 'PATCH', body: data }));
const postStatusSeleksi = async id => unwrapApiData(await apiRequest(`/api/status-seleksi/${id}/posting`, { method: 'PATCH' }));
const postAllStatusSeleksi = async () => unwrapApiData(await apiRequest('/api/status-seleksi/posting-semua', { method: 'PATCH' }));
const getStatusSeleksiMe = async () => unwrapApiData(await apiRequest('/api/status-seleksi/me'));

const getPengumuman = async () => getCurrentUser?.()?.role === CONFIG.roles.ADMINISTRATOR
  ? unwrapApiList(await apiRequest('/api/pengumuman'))
  : getPublicPengumuman();
const getPublicPengumuman = async () => unwrapApiList(await apiRequest('/api/pengumuman/public', { token: '' }));
const createPengumuman = async data => unwrapApiData(await apiRequest('/api/pengumuman', { method: 'POST', body: data }));
const updatePengumuman = async (id, data) => unwrapApiData(await apiRequest(`/api/pengumuman/${id}`, { method: 'PATCH', body: data }));

const getRegistrationSetting = async () => unwrapApiData(await apiRequest('/api/settings/registration', { token: '' }));
const updateRegistrationSetting = async enabled => unwrapApiData(await apiRequest('/api/settings/registration', { method: 'PATCH', body: { registration_enabled: enabled } }));
const getAdminDashboard = async () => unwrapApiData(await apiRequest('/api/dashboard/admin'));
const getPesertaDashboard = async () => unwrapApiData(await apiRequest('/api/dashboard/peserta'));
const getAuthMe = async () => unwrapApiData(await apiRequest('/api/auth/me'));
