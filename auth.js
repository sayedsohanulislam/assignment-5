const AUTH = {
  KEY:      'git_tracker_auth',
  USERNAME: 'admin',
  PASSWORD: 'admin123',

  setSession(username) {
    localStorage.setItem(this.KEY, JSON.stringify({ username, loggedIn: true }));
  },

  getSession() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || null;
    } catch {
      return null;
    }
  },

  clearSession() {
    localStorage.removeItem(this.KEY);
  },

  validate(username, password) {
    return username === this.USERNAME && password === this.PASSWORD;
  },

  isLoggedIn() {
    const s = this.getSession();
    return s && s.loggedIn === true;
  },
};

if (document.getElementById('signinBtn')) {

  const loginLogo = document.getElementById('loginLogo');
  if (loginLogo && typeof IMAGES !== 'undefined') {
    loginLogo.src = IMAGES.github_logo;
  }

  if (AUTH.isLoggedIn()) {
    window.location.href = 'main.html';
  }

  function handleLogin() {
    const username = document.getElementById('usernameInput').value.trim();
    const password = document.getElementById('passwordInput').value.trim();
    const errorEl  = document.getElementById('loginError');

    if (AUTH.validate(username, password)) {
      errorEl.classList.remove('visible');
      AUTH.setSession(username);
      window.location.href = 'main.html';
    } else {
      errorEl.classList.add('visible');
      document.getElementById('passwordInput').value = '';
      document.getElementById('passwordInput').focus();
    }
  }

  document.getElementById('signinBtn').addEventListener('click', handleLogin);

  ['usernameInput', 'passwordInput'].forEach(id => {
    document.getElementById(id).addEventListener('keydown', e => {
      if (e.key === 'Enter') handleLogin();
    });
  });
}

if (document.getElementById('logoutBtn')) {

  if (!AUTH.isLoggedIn()) {
    window.location.href = 'index.html';
  }

  document.getElementById('logoutBtn').addEventListener('click', () => {
    AUTH.clearSession();
    window.location.href = 'index.html';
  });
}
