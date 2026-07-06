// Authentication Module for BAJA Scholarship Application
// IMPORTANT: This is front-end only simulation. Do NOT use this pattern for production.

/**
 * Login function
 */
async function login(email, password) {
  try {
    // Get users from JSON
    const users = await getUsers();
    
    // Find user by email
    const user = users.find(u => u.email === email);
    
    if (!user) {
      return { success: false, message: 'Email tidak ditemukan.' };
    }
    
    // Check password (dummy password is always 123456)
    if (password !== '123456') {
      return { success: false, message: 'Password salah.' };
    }
    
    // For peserta, check if access is approved
    if (user.role === 'peserta') {
      if (user.status !== 'Akses Disetujui') {
        return { success: false, message: 'Akses Anda belum disetujui oleh administrator. Silakan tunggu email persetujuan.' };
      }
    }
    
    // Create session object
    const session = {
      isLoggedIn: true,
      userId: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
      loginTime: new Date().toISOString()
    };
    
    // Save to localStorage
    localStorage.setItem(CONFIG.sessionKey, JSON.stringify(session));
    
    return { success: true, message: 'Login berhasil.', user: session };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: 'Terjadi kesalahan saat login.' };
  }
}

/**
 * Logout function
 */
function logout() {
  localStorage.removeItem(CONFIG.sessionKey);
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

    const validRoles = [CONFIG.roles.ADMINISTRATOR, CONFIG.roles.PESERTA];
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
  } else if (user.role === 'peserta') {
    return 'peserta/dashboard.html';
  }
  
  return 'public/home.html';
}
