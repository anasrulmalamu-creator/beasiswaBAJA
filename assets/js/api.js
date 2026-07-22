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
  const listKeys = ['items', 'users', 'roles', 'access_roles', 'audit_trails', 'participants', 'peserta', 'pendaftar', 'dokumen', 'pengumuman'];
  const key = listKeys.find(item => Array.isArray(data?.[item]));
  return key ? data[key] : [];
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
    const payload = options.responseType === 'blob'
      ? await response.blob()
      : contentType.includes('application/json')
        ? await response.json()
        : response.status === 204
          ? null
          : await response.text();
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
const deletePendaftar = async id => unwrapApiData(await apiRequest(`/api/pendaftar/${id}`, { method: 'DELETE' }));

const getPeserta = async (params = {}) => {
  if (getCurrentUser?.()?.role === CONFIG.roles.PESERTA) return [await getPesertaMe()];
  return unwrapApiList(await apiRequest(`/api/peserta?${new URLSearchParams({ page: 1, limit: 100, ...params })}`));
};
const getPesertaDetail = async id => unwrapApiData(await apiRequest(`/api/peserta/${id}`));
const getPesertaMe = async () => unwrapApiData(await apiRequest('/api/peserta/me'));
const updatePeserta = async (id, data) => unwrapApiData(await apiRequest(`/api/peserta/${id}`, { method: 'PATCH', body: data }));
const updatePesertaMe = async data => unwrapApiData(await apiRequest('/api/peserta/me', { method: 'PATCH', body: data }));
const deletePeserta = async id => unwrapApiData(await apiRequest(`/api/peserta/${id}`, { method: 'DELETE' }));

const getDokumenByPeserta = async id => unwrapApiList(await apiRequest(`/api/dokumen/peserta/${id}`));
const getDokumen = async () => {
  const peserta = await getPeserta();
  const groups = await Promise.all(peserta.map(item => getDokumenByPeserta(item.id)));
  return groups.flat();
};
const uploadDokumen = async (id, file) => {
  const body = file instanceof FormData ? file : new FormData();
  if (!(file instanceof FormData)) body.append('file', file);
  return unwrapApiData(await apiRequest(`/api/dokumen/${id}/upload`, { method: 'PATCH', body }));
};
const downloadDokumen = async id => apiRequest(`/api/dokumen/${id}/file`, { responseType: 'blob' });
const verifyDokumen = async (id, data) => unwrapApiData(await apiRequest(`/api/dokumen/${id}/verifikasi`, { method: 'PATCH', body: data }));
const deleteDokumen = async id => unwrapApiData(await apiRequest(`/api/dokumen/${id}`, { method: 'DELETE' }));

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

const getStatusSeleksi = async (params = {}) => {
  if (getCurrentUser?.()?.role === CONFIG.roles.PESERTA) {
    const record = await getStatusSeleksiMe();
    return record ? [record] : [];
  }
  return unwrapApiList(await apiRequest(`/api/status-seleksi?${new URLSearchParams({ page: 1, limit: 100, ...params })}`));
};
const updateStatusSeleksi = async (id, data) => unwrapApiData(await apiRequest(`/api/status-seleksi/${id}`, { method: 'PATCH', body: data }));
const postStatusSeleksi = async (id, isPosted = true) => unwrapApiData(await apiRequest(`/api/status-seleksi/${id}/posting`, { method: 'PATCH', body: { is_posted: isPosted } }));
const postAllStatusSeleksi = async () => unwrapApiData(await apiRequest('/api/status-seleksi/posting-semua', { method: 'PATCH' }));
const getStatusSeleksiMe = async () => unwrapApiData(await apiRequest('/api/status-seleksi/me'));
const deleteStatusSeleksi = async id => unwrapApiData(await apiRequest(`/api/status-seleksi/${id}`, { method: 'DELETE' }));

const getPengumuman = async () => getCurrentUser?.()?.role === CONFIG.roles.ADMINISTRATOR
  ? unwrapApiList(await apiRequest('/api/pengumuman'))
  : getPublicPengumuman();
const getPublicPengumuman = async () => unwrapApiList(await apiRequest('/api/pengumuman/public', { token: '' }));
const createPengumuman = async data => unwrapApiData(await apiRequest('/api/pengumuman', { method: 'POST', body: data }));
const updatePengumuman = async (id, data) => unwrapApiData(await apiRequest(`/api/pengumuman/${id}`, { method: 'PATCH', body: data }));
const deletePengumuman = async id => unwrapApiData(await apiRequest(`/api/pengumuman/${id}`, { method: 'DELETE' }));

const getRegistrationSetting = async () => unwrapApiData(await apiRequest('/api/settings/registration', { token: '' }));
const updateRegistrationSetting = async enabled => unwrapApiData(await apiRequest('/api/settings/registration', { method: 'PATCH', body: { registration_enabled: enabled } }));
const getAdminDashboard = async () => unwrapApiData(await apiRequest('/api/dashboard/admin'));
const getManagerDashboard = async () => unwrapApiData(await apiRequest('/api/dashboard/manager'));
const getVerificatorDashboard = async () => unwrapApiData(await apiRequest('/api/dashboard/verificator'));
const getPesertaDashboard = async () => unwrapApiData(await apiRequest('/api/dashboard/peserta'));
const getAccessRoles = async () => unwrapApiList(await apiRequest('/api/access-roles'));
const getAccessRoleDetail = async roleKey => unwrapApiData(await apiRequest(`/api/access-roles/${encodeURIComponent(roleKey)}`));
const createAccessRole = async data => unwrapApiData(await apiRequest('/api/access-roles', { method: 'POST', body: data }));
const updateAccessRole = async (roleKey, data) => unwrapApiData(await apiRequest(`/api/access-roles/${encodeURIComponent(roleKey)}`, { method: 'PATCH', body: data }));
const updateAccessRoleStatus = async (roleKey, isActive) => unwrapApiData(await apiRequest(`/api/access-roles/${encodeURIComponent(roleKey)}/status`, { method: 'PATCH', body: { is_active: isActive } }));
const deleteAccessRole = async roleKey => unwrapApiData(await apiRequest(`/api/access-roles/${encodeURIComponent(roleKey)}`, { method: 'DELETE' }));
const getUsers = async (params = {}) => unwrapApiList(await apiRequest(`/api/users?${new URLSearchParams({ page: 1, limit: 20, ...params })}`));
const getUserDetail = async id => unwrapApiData(await apiRequest(`/api/users/${id}`));
const createUser = async data => unwrapApiData(await apiRequest('/api/users', { method: 'POST', body: data }));
const updateUser = async (id, data) => unwrapApiData(await apiRequest(`/api/users/${id}`, { method: 'PATCH', body: data }));
const updateUserStatus = async (id, status) => unwrapApiData(await apiRequest(`/api/users/${id}/status`, { method: 'PATCH', body: { status } }));
const deleteUser = async id => unwrapApiData(await apiRequest(`/api/users/${id}`, { method: 'DELETE' }));
const getAuditTrailsApi = async (params = {}) => unwrapApiList(await apiRequest(`/api/audit-trails?${new URLSearchParams({ page: 1, limit: 100, ...params })}`));
const getAuditTrailDetail = async id => unwrapApiData(await apiRequest(`/api/audit-trails/${id}`));
const getAuthMe = async () => unwrapApiData(await apiRequest('/api/auth/me'));
