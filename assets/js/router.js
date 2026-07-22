// Router Module for BAJA Scholarship Application
// Handles dynamic page loading

const ROUTE_ACCESS = Object.freeze({
  public: Object.freeze([
    'public/home.html',
    'public/register.html',
    'public/login.html'
  ]),
  administrator: Object.freeze([
    'admin/dashboard.html',
    'admin/pendaftar.html',
    'admin/validasi-peserta.html',
    'admin/verifikasi-berkas.html',
    'admin/status-seleksi.html',
    'admin/pengumuman.html',
    'admin/audit-trail.html'
  ]),
  verificator: Object.freeze([
    'verificator/dashboard.html',
    'admin/verifikasi-berkas.html',
    'admin/status-seleksi.html'
  ]),
  manager: Object.freeze([
    'manager/dashboard.html',
    'manager/role-access.html',
    'admin/audit-trail.html'
  ]),
  peserta: Object.freeze([
    'peserta/dashboard.html',
    'peserta/upload-berkas.html',
    'peserta/status-pendaftaran.html',
    'peserta/pengumuman.html'
  ])
});

function getAllowedRoles(pagePath) {
  if (typeof pagePath !== 'string' || pagePath.includes('..') || /[\\?#]/.test(pagePath)) {
    return null;
  }

  return Object.keys(ROUTE_ACCESS).filter(role => ROUTE_ACCESS[role].includes(pagePath));
}

/**
 * Load page content dynamically
 */
async function loadPage(pagePath) {
  const mainContent = document.getElementById('mainContent');

  const authCheck = checkRouteAuthorization(pagePath);
  if (!authCheck.authorized) {
    if (authCheck.reason === 'not-found') {
      showNotFoundPage();
      return false;
    }

    if (authCheck.reason === 'not-authenticated') {
      showToast('Akses ditolak. Silakan login dengan akun yang sesuai.', 'warning');
      showUnauthorizedPage();
      return false;
    }

    showUnauthorizedPage();
    return false;
  }
  
  try {
    showLoading(mainContent);
    
    const response = await fetch(`./pages/${pagePath}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        showNotFoundPage();
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
      return;
    }
    
    const html = await response.text();
    renderLayoutByRole(pagePath.startsWith('public/') ? 'public' : getCurrentUser()?.role);

    document.querySelectorAll('script[data-dynamic-page-script]').forEach(script => script.remove());
    mainContent.innerHTML = html;
    
    // Execute any inline scripts
    const scripts = mainContent.querySelectorAll('script');
    scripts.forEach(script => {
      const newScript = document.createElement('script');
      newScript.dataset.dynamicPageScript = 'true';
      newScript.textContent = script.textContent;
      document.body.appendChild(newScript);
    });
    
    // Update page title
    const title = mainContent.querySelector('h1')?.textContent || pagePath.split('/').pop().replace('.html', '');
    setPageTitle(title);
    
    // Update topbar title
    const pageTitle = document.getElementById('page-title');
    if (pageTitle) {
      pageTitle.textContent = title;
    }

    setActiveMenu(pagePath);
    
    // Scroll to top
    window.scrollTo(0, 0);
    
  } catch (error) {
    console.error('Error loading page:', error);
    mainContent.innerHTML = `
      <div class="flex min-h-[60vh] items-center justify-center py-8">
        <div class="w-full max-w-lg rounded-3xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-10">
          <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-xl font-bold text-red-700">!</div>
          <h2 class="mt-5 text-2xl font-bold text-slate-900">Halaman gagal dimuat</h2>
          <p class="mt-3 leading-7 text-slate-600">Tidak dapat memuat ${sanitizeHTML(pagePath)}. Periksa koneksi server lokal lalu coba kembali.</p>
          <button class="mt-7 min-h-11 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-100" onclick="navigateTo('public/home.html')">Kembali ke Beranda</button>
        </div>
      </div>`;
  }
}

/**
 * Adjust the shared shell for public and authenticated pages.
 */
function renderLayoutByRole(role) {
  const mainContent = document.getElementById('mainContent');
  const contentWrapper = mainContent?.parentElement;
  const sidebar = document.getElementById('sidebar');
  const app = document.getElementById('app');
  if (!mainContent || !contentWrapper) return;

  const isPublic = role === 'public' || !role;
  contentWrapper.classList.toggle('lg:ml-64', !isPublic);
  mainContent.classList.toggle('p-3', !isPublic);
  mainContent.classList.toggle('sm:p-4', !isPublic);
  mainContent.classList.toggle('lg:p-5', !isPublic);
  app?.classList.toggle('public-compact', isPublic);
  app?.classList.toggle('admin-compact', role === 'administrator');
  app?.classList.toggle('participant-compact', role === 'peserta');

  if (sidebar) {
    sidebar.classList.add('hidden');
    sidebar.classList.toggle('lg:block', !isPublic);
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    sidebar.setAttribute('aria-hidden', String(isPublic || !isDesktop));
  }
}

/**
 * Navigate to a page
 */
function navigateTo(pagePath) {
  return loadPage(pagePath);
}

/**
 * Check if user is authorized to access a route
 */
function checkRouteAuthorization(pagePath) {
  const user = getCurrentUser();
  const allowedRoles = getAllowedRoles(pagePath);

  if (!allowedRoles.length) {
    return { authorized: false, reason: 'not-found' };
  }

  if (!user) {
    return allowedRoles.includes('public')
      ? { authorized: true }
      : { authorized: false, reason: 'not-authenticated' };
  }

  return allowedRoles.includes(user.role)
    ? { authorized: true }
    : { authorized: false, reason: 'forbidden' };
}

/**
 * Show unauthorized page
 */
function showUnauthorizedPage() {
  const mainContent = document.getElementById('mainContent');
  
  mainContent.innerHTML = `
    <div class="flex min-h-[65vh] items-center justify-center py-8 sm:py-12">
      <div class="w-full max-w-lg rounded-3xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-10">
        <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-2xl font-bold text-red-700">!</div>
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">Akses dibatasi</p>
        <h2 class="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Halaman tidak diizinkan</h2>
        <p class="mt-3 leading-7 text-slate-600">Anda tidak memiliki izin untuk mengakses halaman ini.</p>
        <button class="mt-7 min-h-11 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200" onclick="navigateTo('${getInitialPage()}')">Kembali ke Dashboard</button>
      </div>
    </div>`;
  
  setPageTitle('Akses Ditolak');
}

/**
 * Show not found page
 */
function showNotFoundPage() {
  const mainContent = document.getElementById('mainContent');
  
  mainContent.innerHTML = `
    <div class="flex min-h-[65vh] items-center justify-center py-8 sm:py-12">
      <div class="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">404</p>
        <h2 class="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Halaman tidak ditemukan</h2>
        <p class="mt-3 leading-7 text-slate-600">Halaman yang Anda cari tidak tersedia.</p>
        <button class="mt-7 min-h-11 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200" onclick="navigateTo('${getInitialPage()}')">Kembali ke Beranda</button>
      </div>
    </div>`;
  
  setPageTitle('Halaman Tidak Ditemukan');
}

/**
 * Initialize router
 */
function initRoute() {
  const user = getCurrentUser();
  const initialPage = user ? getInitialPage() : 'public/home.html';
  navigateTo(initialPage);
}

/**
 * Handle browser back/forward buttons
 */
window.addEventListener('popstate', () => {
  const page = new URLSearchParams(window.location.search).get('page') || 'public/home.html';
  navigateTo(page);
});
