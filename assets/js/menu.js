// Menu Module for BAJA Scholarship Application

const publicMenu = [
  { label: 'Beranda', page: 'public/home.html', code: 'BR' },
  { label: 'Daftar Beasiswa', page: 'public/register.html', code: 'DF' },
  { label: 'Login', page: 'public/login.html', code: 'LG' }
];

const adminMenu = [
  { label: 'Dashboard', page: 'admin/dashboard.html', code: 'DB' },
  { label: 'Data Pendaftar', page: 'admin/pendaftar.html', code: 'DP' },
  { label: 'Validasi Peserta', page: 'admin/validasi-peserta.html', code: 'VP' },
  { label: 'Verifikasi Berkas', page: 'admin/verifikasi-berkas.html', code: 'VB' },
  { label: 'Status Seleksi', page: 'admin/status-seleksi.html', code: 'SS' },
  { label: 'Pengumuman', page: 'admin/pengumuman.html', code: 'PG' },
  { label: 'Audit Trail', page: 'admin/audit-trail.html', code: 'AT' },
  { label: 'Keluar', page: null, code: 'KL', action: 'logout' }
];

const pesertaMenu = [
  { label: 'Dashboard', page: 'peserta/dashboard.html', code: 'DB' },
  { label: 'Upload Berkas', page: 'peserta/upload-berkas.html', code: 'UB' },
  { label: 'Status Pendaftaran', page: 'peserta/status-pendaftaran.html', code: 'SP' },
  { label: 'Pengumuman', page: 'peserta/pengumuman.html', code: 'PG' },
  { label: 'Keluar', page: null, code: 'KL', action: 'logout' }
];

const verificatorMenu = [
  { label: 'Dashboard', page: 'verificator/dashboard.html', code: 'DB' },
  { label: 'Verifikasi Berkas', page: 'admin/verifikasi-berkas.html', code: 'VB' },
  { label: 'Status Seleksi', page: 'admin/status-seleksi.html', code: 'SS' },
  { label: 'Keluar', page: null, code: 'KL', action: 'logout' }
];

const managerMenu = [
  { label: 'Dashboard', page: 'manager/dashboard.html', code: 'DB' },
  { label: 'Kelola Role', page: 'manager/role-access.html', code: 'KR' },
  { label: 'Audit Trail', page: 'admin/audit-trail.html', code: 'AT' },
  { label: 'Keluar', page: null, code: 'KL', action: 'logout' }
];

function getMenuByRole(role) {
  if (role === 'administrator') return adminMenu;
  if (role === 'verificator') return verificatorMenu;
  if (role === 'manager') return managerMenu;
  if (role === 'peserta') return pesertaMenu.filter(item => item.page !== 'peserta/upload-berkas.html' || isParticipantUploadEnabled());
  return publicMenu;
}

function renderMenu() {
  const user = getCurrentUser();
  const role = user?.role || 'public';
  const menu = getMenuByRole(role);
  renderSidebar(role, menu, user);
  renderTopbar(role, menu, user);
}

function renderSidebar(role, menu, user) {
  const sidebarEl = document.getElementById('sidebar');
  if (!sidebarEl) return;

  if (role === 'public') {
    sidebarEl.innerHTML = '';
    sidebarEl.className = 'hidden';
    sidebarEl.setAttribute('aria-hidden', 'true');
    return;
  }

  const safeName = sanitizeHTML(user?.name || 'Pengguna BAJA');
  const safeEmail = sanitizeHTML(user?.email || '-');
  const roleLabels = { administrator: 'Reviewer', verificator: 'Verificator', manager: 'Manager', peserta: 'Peserta' };
  const roleLabel = roleLabels[role] || 'Pengguna';
  const menuHTML = menu.map((item) => {
    const actionClass = item.action === 'logout'
      ? 'mt-4 border border-red-100 text-red-700 hover:bg-red-50'
      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950';
    const clickHandler = item.action === 'logout'
      ? 'handleMenuClick(this)'
      : `handleMenuClick(this, '${item.page}')`;

    return `
      <button type="button" data-menu-item="${item.page || 'logout'}" onclick="${clickHandler}"
        class="sidebar-item relative flex min-h-10 w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm font-semibold transition ${actionClass} focus:outline-none focus:ring-4 focus:ring-emerald-100">
        <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[11px] font-bold tracking-wide text-slate-600">${item.code}</span>
        <span>${item.label}</span>
      </button>`;
  }).join('');

  sidebarEl.className = 'fixed inset-0 z-50 hidden lg:block lg:inset-y-0 lg:left-0 lg:right-auto lg:w-64';
  sidebarEl.setAttribute('aria-hidden', String(!window.matchMedia('(min-width: 1024px)').matches));
  sidebarEl.innerHTML = `
    <button type="button" class="absolute inset-0 bg-slate-950/45 backdrop-blur-sm lg:hidden" aria-label="Tutup menu" onclick="closeMobileMenu()"></button>
    <div class="relative flex h-full w-80 max-w-[86vw] flex-col border-r border-slate-200 bg-white shadow-2xl lg:w-64 lg:shadow-none">
      <div class="flex h-16 items-center justify-between border-b border-slate-100 px-4">
        <div class="flex items-center gap-3">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-sm font-bold text-white shadow-sm">B</div>
          <div>
            <p class="font-bold text-slate-950">BAJA</p>
            <p class="text-xs font-medium text-slate-500">Portal ${roleLabel}</p>
          </div>
        </div>
        <button type="button" onclick="closeMobileMenu()" class="min-h-10 rounded-xl px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-emerald-100 lg:hidden">Tutup</button>
      </div>
      <div class="mx-3 mt-3 rounded-xl bg-emerald-50 p-3">
        <p class="text-xs font-semibold uppercase tracking-wider text-emerald-700">${roleLabel}</p>
        <p class="mt-1 truncate text-sm font-bold text-slate-950">${safeName}</p>
        <p class="mt-0.5 truncate text-xs text-slate-600">${safeEmail}</p>
      </div>
      <nav class="flex-1 space-y-1 overflow-y-auto px-3 py-3" aria-label="Menu ${roleLabel}">${menuHTML}</nav>
      <div class="border-t border-slate-100 px-4 py-3 text-xs leading-5 text-slate-500">Pendaftaran Beasiswa BAJA</div>
    </div>`;
}

function renderTopbar(role, menu, user) {
  const topbarEl = document.getElementById('topbar');
  if (!topbarEl) return;

  if (role === 'public') {
    topbarEl.innerHTML = `
      <div class="border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div class="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button type="button" onclick="handleMenuClick(this, 'public/home.html')" class="flex items-center gap-3 rounded-2xl text-left focus:outline-none focus:ring-4 focus:ring-emerald-100">
            <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-sm font-bold text-white shadow-sm">B</span>
            <span><span class="block font-bold text-slate-950">BAJA</span><span class="block text-xs text-slate-500">Beasiswa Pendidikan</span></span>
          </button>
          <nav class="hidden items-center gap-1 md:flex" aria-label="Menu publik">
            ${menu.map((item) => `<button type="button" data-menu-item="${item.page}" onclick="handleMenuClick(this, '${item.page}')" class="rounded-full px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-100">${item.label}</button>`).join('')}
          </nav>
          <button id="mobile-menu-button" type="button" class="min-h-11 rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-emerald-100 md:hidden" aria-expanded="false" aria-controls="public-mobile-menu" onclick="toggleMobileMenu()">Menu</button>
        </div>
        <nav id="public-mobile-menu" class="hidden border-t border-slate-100 px-4 py-3 md:hidden" aria-label="Menu publik mobile">
          <div class="mx-auto grid max-w-7xl gap-1">
            ${menu.map((item) => `<button type="button" data-menu-item="${item.page}" onclick="handleMenuClick(this, '${item.page}')" class="min-h-12 rounded-2xl px-4 text-left text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-100">${item.label}</button>`).join('')}
          </div>
        </nav>
      </div>`;
    return;
  }

  const safeName = sanitizeHTML(user?.name || 'Pengguna BAJA');
  const roleLabels = { administrator: 'Reviewer', verificator: 'Verificator', manager: 'Manager', peserta: 'Peserta' };
  const roleLabel = roleLabels[role] || 'Pengguna';
  topbarEl.innerHTML = `
    <div class="border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div class="flex min-h-14 items-center justify-between gap-3 px-3 sm:px-4 lg:px-5">
        <div class="flex min-w-0 items-center gap-3">
          <button id="mobile-menu-button" type="button" class="min-h-9 shrink-0 rounded-full border border-slate-200 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-emerald-100 lg:hidden" aria-expanded="false" aria-controls="sidebar" onclick="toggleMobileMenu()">Menu</button>
          <div class="min-w-0">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">Portal ${roleLabel}</p>
            <h1 class="truncate text-base font-bold text-slate-950" id="page-title">Dashboard</h1>
          </div>
        </div>
        <div class="flex shrink-0 items-center gap-2 sm:gap-3">
          <div class="hidden text-right sm:block"><p class="max-w-40 truncate text-sm font-semibold text-slate-800">${safeName}</p><p class="text-xs text-slate-500">${roleLabel}</p></div>
          <button type="button" class="min-h-9 rounded-full border border-slate-200 px-3 text-sm font-semibold text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-4 focus:ring-red-100" onclick="handleMenuClick(this)">Keluar</button>
        </div>
      </div>
    </div>`;
}

function handleMenuClick(element, page) {
  closeMobileMenu();
  if (!page) {
    const result = logout();
    renderMenu();
    showToast(result.message, 'success');
    setTimeout(() => navigateTo('public/home.html'), 300);
    return;
  }
  navigateTo(page);
}

function setActiveMenu(pagePath) {
  document.querySelectorAll('[data-menu-item]').forEach((item) => {
    const isActive = item.dataset.menuItem === pagePath;
    item.classList.toggle('active', isActive);
    if (isActive) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
}

function toggleMobileMenu() {
  const publicMenuEl = document.getElementById('public-mobile-menu');
  const button = document.getElementById('mobile-menu-button');
  if (publicMenuEl) {
    const willOpen = publicMenuEl.classList.contains('hidden');
    publicMenuEl.classList.toggle('hidden');
    button?.setAttribute('aria-expanded', String(willOpen));
    return;
  }

  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;
  const willOpen = sidebar.classList.contains('hidden');
  sidebar.classList.toggle('hidden');
  sidebar.setAttribute('aria-hidden', String(!willOpen));
  button?.setAttribute('aria-expanded', String(willOpen));
  document.body.classList.toggle('overflow-hidden', willOpen);
}

function closeMobileMenu() {
  const publicMenuEl = document.getElementById('public-mobile-menu');
  publicMenuEl?.classList.add('hidden');

  const sidebar = document.getElementById('sidebar');
  if (sidebar && !window.matchMedia('(min-width: 1024px)').matches) {
    sidebar.classList.add('hidden');
    sidebar.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('mobile-menu-button')?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('overflow-hidden');
}

function syncResponsiveNavigation() {
  const user = getCurrentUser();
  const sidebar = document.getElementById('sidebar');
  if (!sidebar || !user) return;

  const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
  sidebar.setAttribute('aria-hidden', String(!isDesktop));
  if (isDesktop) {
    document.body.classList.remove('overflow-hidden');
    document.getElementById('mobile-menu-button')?.setAttribute('aria-expanded', 'false');
  } else {
    sidebar.classList.add('hidden');
  }
}

function initMenu() {
  renderMenu();
  window.addEventListener('resize', syncResponsiveNavigation);
}
