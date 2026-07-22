// Utility Functions for BAJA Scholarship Application

function formatDate(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container') || createToastContainer();
  const toast = document.createElement('div');
  const colorMap = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    error: 'border-red-200 bg-red-50 text-red-900',
    warning: 'border-amber-200 bg-amber-50 text-amber-900',
    info: 'border-blue-200 bg-blue-50 text-blue-900'
  };

  toast.className = `toast pointer-events-auto border text-sm font-semibold ${colorMap[type] || colorMap.info}`;
  toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slide-out 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, CONFIG.ui.toastDuration);
}

function createToastContainer() {
  const container = document.createElement('div');
  container.id = 'toast-container';
  container.className = 'pointer-events-none fixed inset-x-4 bottom-4 z-[80] space-y-3 sm:inset-x-auto sm:bottom-auto sm:right-4 sm:top-4 sm:w-full sm:max-w-sm';
  container.setAttribute('aria-live', 'polite');
  document.body.appendChild(container);
  return container;
}

function renderBadge(status) {
  const statusLower = status ? status.toLowerCase() : '';
  const badgeColorMap = {
    'valid': ['bg-emerald-100', 'text-emerald-800'],
    'diterima': ['bg-emerald-100', 'text-emerald-800'],
    'sudah diposting': ['bg-emerald-100', 'text-emerald-800'],
    'akses disetujui': ['bg-emerald-100', 'text-emerald-800'],
    'active': ['bg-emerald-100', 'text-emerald-800'],
    'aktif': ['bg-emerald-100', 'text-emerald-800'],
    'menunggu verifikasi': ['bg-amber-100', 'text-amber-800'],
    'dalam seleksi': ['bg-amber-100', 'text-amber-800'],
    'perlu perbaikan': ['bg-amber-100', 'text-amber-800'],
    'menunggu validasi admin': ['bg-amber-100', 'text-amber-800'],
    'cadangan': ['bg-amber-100', 'text-amber-800'],
    'tidak valid': ['bg-red-100', 'text-red-800'],
    'ditolak': ['bg-red-100', 'text-red-800'],
    'tidak diterima': ['bg-red-100', 'text-red-800'],
    'tidak lolos administrasi': ['bg-red-100', 'text-red-800'],
    'lolos administrasi': ['bg-blue-100', 'text-blue-800'],
    'diproses': ['bg-blue-100', 'text-blue-800'],
    'belum upload': ['bg-slate-100', 'text-slate-700'],
    'belum diposting': ['bg-slate-100', 'text-slate-700'],
    'belum diproses': ['bg-slate-100', 'text-slate-700'],
    'inactive': ['bg-slate-100', 'text-slate-700'],
    'nonaktif': ['bg-slate-100', 'text-slate-700']
  };
  const [background, textColor] = badgeColorMap[statusLower] || ['bg-slate-100', 'text-slate-700'];
  return `<span class="inline-flex items-center whitespace-nowrap rounded-full ${background} ${textColor} px-3 py-1 text-xs font-semibold">${sanitizeHTML(status || '-')}</span>`;
}

function showLoading(targetElement) {
  const target = typeof targetElement === 'string' ? document.querySelector(targetElement) : targetElement;
  if (!target) return;
  target.innerHTML = `
    <div class="flex items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white py-12">
      <div class="inline-flex items-center gap-3 text-slate-600">
        <div class="h-5 w-5 animate-spin rounded-full border-2 border-emerald-200 border-t-emerald-700"></div>
        <span class="text-sm font-semibold">Memuat data...</span>
      </div>
    </div>`;
}

function showEmptyState(targetElement, message = 'Data tidak ditemukan') {
  const target = typeof targetElement === 'string' ? document.querySelector(targetElement) : targetElement;
  if (!target) return;
  target.innerHTML = `
    <div class="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12">
      <h3 class="text-lg font-bold text-slate-900">Belum ada data</h3>
      <p class="mx-auto mt-2 max-w-md leading-7 text-slate-600">${sanitizeHTML(message)}</p>
    </div>`;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isNumeric(value) {
  return /^\d+$/.test(value);
}

function isEightDigitBN(value) {
  return /^\d{8}$/.test(value);
}

function isValidIPK(value) {
  const normalized = String(value).trim();
  if (!/^\d(?:[.,]\d{1,2})?$/.test(normalized)) return false;
  const ipk = Number(normalized.replace(',', '.'));
  return Number.isFinite(ipk) && ipk >= 0 && ipk <= 4;
}

function recordAuditTrail(entry) {
  const storageKey = 'baja_audit_trails';
  const currentUser = getCurrentUser?.();
  let trails = [];
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    trails = Array.isArray(stored) ? stored : [];
  } catch (error) {
    console.warn('Audit trail LocalStorage tidak valid; membuat daftar baru.', error);
  }
  const auditEntry = {
    id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    actor_user_id: currentUser?.userId || null,
    actor_name: currentUser?.name || 'Administrator',
    actor_role: currentUser?.role || 'administrator',
    action: entry.action,
    entity_type: entry.entity_type,
    entity_id: entry.entity_id,
    participant_id: entry.participant_id || null,
    previous_value: entry.previous_value ?? null,
    new_value: entry.new_value ?? null,
    note: entry.note || '',
    occurred_at: new Date().toISOString()
  };
  trails.unshift(auditEntry);
  localStorage.setItem(storageKey, JSON.stringify(trails.slice(0, 500)));
  return auditEntry;
}

function getAuditTrails(filters = {}) {
  try {
    const stored = JSON.parse(localStorage.getItem('baja_audit_trails') || '[]');
    if (!Array.isArray(stored)) return [];
    return stored.filter(item => Object.entries(filters).every(([key, value]) => value === undefined || item[key] === value));
  } catch (error) {
    console.warn('Audit trail gagal dibaca.', error);
    return [];
  }
}

function setPageTitle(title) {
  document.title = `${title} - ${CONFIG.appName}`;
}

function isRegistrationEnabled() {
  return localStorage.getItem(CONFIG.featureFlags.registrationEnabledKey) !== 'false';
}

async function refreshRegistrationEnabled() {
  const setting = await getRegistrationSetting();
  const enabled = setting.registration_enabled === true;
  localStorage.setItem(CONFIG.featureFlags.registrationEnabledKey, String(enabled));
  return enabled;
}

function setRegistrationEnabled(isEnabled) {
  localStorage.setItem(CONFIG.featureFlags.registrationEnabledKey, String(Boolean(isEnabled)));
  return isRegistrationEnabled();
}

function isParticipantUploadEnabled() {
  return localStorage.getItem(CONFIG.featureFlags.participantUploadEnabledKey) !== 'false';
}

function setParticipantUploadEnabled(isEnabled) {
  localStorage.setItem(CONFIG.featureFlags.participantUploadEnabledKey, String(Boolean(isEnabled)));
  return isParticipantUploadEnabled();
}

function openModal(content, title = '') {
  let modal = document.getElementById('app-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'app-modal';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" id="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="app-modal-title" tabindex="-1">
      <div class="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/70 bg-white shadow-2xl sm:rounded-3xl">
        ${title ? `<div class="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur sm:px-6"><h2 id="app-modal-title" class="text-lg font-bold text-slate-900">${sanitizeHTML(title)}</h2><button type="button" onclick="closeModal()" class="min-h-11 rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-emerald-100">Tutup</button></div>` : ''}
        <div class="p-5 sm:p-6">${content}</div>
      </div>
    </div>`;

  const backdrop = document.getElementById('modal-backdrop');
  backdrop.addEventListener('click', (event) => {
    if (event.target.id === 'modal-backdrop') closeModal();
  });
  backdrop.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
  document.body.classList.add('overflow-hidden');
  backdrop.focus();
}

function closeModal() {
  document.getElementById('app-modal')?.remove();
  document.body.classList.remove('overflow-hidden');
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function sanitizeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text == null ? '' : String(text);
  return div.innerHTML;
}

function capitalizeFirst(text) {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
}
