// Authentication Module for BAJA Scholarship Application
// Token API disimpan di browser untuk aplikasi HTML statis ini.

/**
 * Login function
 */
async function login(email, password, requestedRole) {
  try {
    const payload = await apiRequest('/api/auth/login', { method: 'POST', token: '', body: { email, password } });
    const data = unwrapApiData(payload);
    const user = data.user;
    if (requestedRole && user.role !== requestedRole) {
      return { success: false, message: `Akun ini terdaftar sebagai ${user.role}, bukan ${requestedRole}.` };
    }
    localStorage.setItem(CONFIG.tokenKey, data.token);
    
    // Create session object
    const session = {
      isLoggedIn: true,
      userId: user.id,
      peserta_id: user.peserta_id || null,
      role: user.role,
      name: user.name,
      email: user.email,
      loginTime: new Date().toISOString()
    };
    
    // Save to localStorage
    localStorage.setItem(CONFIG.sessionKey, JSON.stringify(session));
    
    return { success: true, message: payload.message || 'Login berhasil.', user: session };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: error.message || 'Terjadi kesalahan saat login.' };
  }
}

/**
 * Logout function
 */
function logout() {
  localStorage.removeItem(CONFIG.sessionKey);
  localStorage.removeItem(CONFIG.tokenKey);
  return { success: true, message: 'Logout berhasil.' };
}

/**
 * Get current user from session
 */
function getCurrentUser() {
  const sessionData = localStorage.getItem(CONFIG.sessionKey);
  
  if (!sessionData) {
    return null;
  }
  
  try {
    const user = JSON.parse(sessionData);

    const validRoles = [CONFIG.roles.ADMINISTRATOR, CONFIG.roles.VERIFICATOR, CONFIG.roles.MANAGER, CONFIG.roles.PESERTA];
    const hasValidIdentity = Number.isFinite(Number(user?.userId));
    if (user?.isLoggedIn !== true || !validRoles.includes(user?.role) || !hasValidIdentity) {
      logout();
      return null;
    }
    
    // Check if session is still valid (optional: check timeout)
    if (user.loginTime) {
      const loginTime = new Date(user.loginTime).getTime();
      const now = new Date().getTime();
      
      if (now - loginTime > CONFIG.sessionTimeout) {
        logout();
        return null;
      }
    }
    
    return user;
  } catch (error) {
    console.error('Error parsing session:', error);
    return null;
  }
}

/**
 * Set current user (for internal use)
 */
function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(CONFIG.sessionKey, JSON.stringify(user));
  } else {
    logout();
  }
}

/**
 * Check if user is authenticated
 */
function isAuthenticated() {
  return getCurrentUser() !== null;
}

/**
 * Check if user has specific role
 */
function hasRole(role) {
  const user = getCurrentUser();
  return user && user.role === role;
}

/**
 * Protect route - redirect if not authorized
 */
function protectRoute(allowedRoles) {
  const user = getCurrentUser();
  
  // If not authenticated
  if (!user) {
    return { authorized: false, reason: 'not-authenticated' };
  }
  
  // If role not in allowed list
  if (!allowedRoles.includes(user.role)) {
    return { authorized: false, reason: 'forbidden' };
  }
  
  return { authorized: true };
}

/**
 * Redirect after login based on role
 */
function redirectAfterLogin(user) {
  if (user.role === 'administrator') {
    navigateTo('admin/dashboard.html');
  } else if (user.role === 'verificator') {
    navigateTo('verificator/dashboard.html');
  } else if (user.role === 'manager') {
    navigateTo('manager/dashboard.html');
  } else if (user.role === 'peserta') {
    navigateTo('peserta/dashboard.html');
  } else {
    navigateTo('public/home.html');
  }
}

/**
 * Get initial redirect page based on role
 */
function getInitialPage() {
  const user = getCurrentUser();
  
  if (!user) {
    return 'public/home.html';
  }
  
  if (user.role === 'administrator') {
    return 'admin/dashboard.html';
  } else if (user.role === 'verificator') {
    return 'verificator/dashboard.html';
  } else if (user.role === 'manager') {
    return 'manager/dashboard.html';
  } else if (user.role === 'peserta') {
    return 'peserta/dashboard.html';
  }
  
  return 'public/home.html';
}
