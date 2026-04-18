// ===== LuxeDrive India - Global Utilities JS =====
// API_BASE is set per-page via window.API_BASE before this script loads

// ===== Indian Rupee Formatter =====
function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

// ===== Auth Management =====
const Auth = {
  getUser() { 
    try { return JSON.parse(localStorage.getItem('luxedrive_user')); } 
    catch { return null; } 
  },
  getToken() { return localStorage.getItem('luxedrive_token'); },
  isLoggedIn() { return !!this.getToken() && !!this.getUser(); },
  isAdmin() { const u = this.getUser(); return u && u.role === 'admin'; },
  login(user, token) {
    localStorage.setItem('luxedrive_user', JSON.stringify(user));
    localStorage.setItem('luxedrive_token', token);
  },
  logout() {
    localStorage.removeItem('luxedrive_user');
    localStorage.removeItem('luxedrive_token');
    window.location.href = '../frontend/index.html';
  }
};

// ===== API Utility =====
async function apiCall(endpoint, method = 'GET', body = null) {
  const base = window.API_BASE || '../backend';
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  const token = Auth.getToken();
  if (token) options.headers['Authorization'] = `Bearer ${token}`;
  if (body) options.body = JSON.stringify(body);
  
  try {
    const res = await fetch(`${base}/${endpoint}`, options);
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    return { success: false, message: 'Network error. Please check your connection.' };
  }
}

// ===== Toast Notifications =====
const Toast = {
  container: null,
  init() {
    if (!document.querySelector('.toast-container')) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    } else {
      this.container = document.querySelector('.toast-container');
    }
  },
  show(message, type = 'info', duration = 4000) {
    this.init();
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${message}</span>`;
    this.container.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
  },
  success(msg) { this.show(msg, 'success'); },
  error(msg) { this.show(msg, 'error'); },
  info(msg) { this.show(msg, 'info'); }
};

// ===== Modal Manager =====
const Modal = {
  open(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; }
  },
  close(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.remove('active'); document.body.style.overflow = ''; }
  },
  closeAll() {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    document.body.style.overflow = '';
  }
};

// ===== Navbar =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-mobile-menu');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      if (navLinks) navLinks.classList.toggle('open');
    });
  }

  // Update nav based on auth
  const navAuth = document.getElementById('nav-auth');
  if (navAuth) {
    if (Auth.isLoggedIn()) {
      const user = Auth.getUser();
      navAuth.innerHTML = `
        <a href="${Auth.isAdmin() ? 'pages/admin.html' : 'pages/dashboard.html'}" class="btn btn-ghost btn-sm">
          👤 ${user.name.split(' ')[0]}
        </a>
        <button onclick="Auth.logout()" class="btn btn-outline btn-sm">Sign Out</button>
      `;
    } else {
      navAuth.innerHTML = `
        <button onclick="Modal.open('auth-modal')" id="sign-in-btn" class="btn btn-ghost btn-sm">Sign In</button>
        <button onclick="Modal.open('auth-modal')" class="btn btn-primary btn-sm">Book Now</button>
      `;
    }
  }
}

// ===== Auth Modal =====
function initAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (!modal) return;

  // Close on overlay click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) Modal.close('auth-modal');
  });

  // Close button
  modal.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => Modal.close('auth-modal'));
  });

  // Tab switch
  window.switchTab = function(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.add('hidden'));
    document.getElementById(`tab-${tab}`)?.classList.add('active');
    document.getElementById(`form-${tab}`)?.classList.remove('hidden');
  };

  // Login form
  const loginForm = document.getElementById('form-login');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = loginForm.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Signing in...';
      
      const data = await apiCall('auth.php?action=login', 'POST', {
        email: loginForm.email.value,
        password: loginForm.password.value
      });
      
      btn.disabled = false; btn.textContent = 'Sign In';
      
      if (data.success) {
        Auth.login(data.user, data.token);
        Toast.success(`Welcome back, ${data.user.name}! 🎉`);
        Modal.close('auth-modal');
        setTimeout(() => initNavbar(), 300);
        if (window.onLoginSuccess) window.onLoginSuccess(data.user);
      } else {
        showFormError('login-error', data.message);
      }
    });
  }

  // Register form
  const regForm = document.getElementById('form-register');
  if (regForm) {
    regForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = regForm.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Creating account...';
      
      if (regForm.password.value !== regForm.confirm_password.value) {
        showFormError('register-error', 'Passwords do not match');
        btn.disabled = false; btn.textContent = 'Create Account';
        return;
      }
      
      const data = await apiCall('auth.php?action=register', 'POST', {
        name: regForm.full_name.value,
        email: regForm.email.value,
        password: regForm.password.value,
        phone: regForm.phone.value
      });
      
      btn.disabled = false; btn.textContent = 'Create Account';
      
      if (data.success) {
        Auth.login(data.user, data.token);
        Toast.success('Account created! Welcome to LuxeDrive 🚗');
        Modal.close('auth-modal');
        setTimeout(() => initNavbar(), 300);
      } else {
        showFormError('register-error', data.message);
      }
    });
  }
}

function showFormError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.remove('hidden'); }
}

// ===== Page Loader =====
function showLoader(container) {
  if (container) container.innerHTML = `<div class="loading-spinner"><div class="spinner"></div><span>Loading...</span></div>`;
}

// ===== Scroll Animations =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.vehicle-card, .step-card, .testimonial-card, .stat-card').forEach(el => {
    observer.observe(el);
  });
}

// ===== Date Utils =====
function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

function dateDiff(d1, d2) {
  const ms = new Date(d2) - new Date(d1);
  return Math.max(0, Math.round(ms / (1000 * 60 * 60 * 24)));
}

// ===== Confirm Dialog =====
function confirmAction(msg, callback) {
  if (window.confirm(msg)) callback();
}

// Init on every page
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAuthModal();
  initScrollAnimations();
});
