// Main Application Entry Point for BAJA Scholarship Application

async function initApp() {
  try {
    initMenu();
    initRoute();
    console.log('BAJA Scholarship Application initialized successfully');
  } catch (error) {
    console.error('Application initialization error:', error);
    document.getElementById('mainContent').innerHTML = `
      <div class="rounded-3xl border border-red-100 bg-white p-6 shadow-sm sm:p-8">
        <p class="text-lg font-bold text-red-800">Kesalahan Inisialisasi Aplikasi</p>
        <p class="mt-2 leading-7 text-red-700">${sanitizeHTML(error.message)}</p>
      </div>`;
  }
}

document.addEventListener('DOMContentLoaded', initApp);

window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});
