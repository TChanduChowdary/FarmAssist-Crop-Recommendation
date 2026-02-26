document.addEventListener('DOMContentLoaded', function () {
  // Cached DOM refs
  const loginSection = document.getElementById('login-section');
  const registrationSection = document.getElementById('registration-section');
  const navBar = document.getElementById('main-nav');

  const loginForm = document.getElementById('login-form');
  const registrationForm = document.getElementById('registration-form');
  const showRegistrationBtn = document.getElementById('show-registration');
  const showLoginBtn = document.getElementById('show-login');
  const themeSelect = document.getElementById('theme-select');

  let editingUser = null;

  // Safe helper to show/hide login/registration sections
  function showSection(section){
    if (loginSection) loginSection.style.display = 'none';
    if (registrationSection) registrationSection.style.display = 'none';
    if (section) section.style.display = 'block';
  }

  // Toggle buttons
  showRegistrationBtn && showRegistrationBtn.addEventListener('click', function(e){
    e.preventDefault();
    showSection(registrationSection);
    editingUser = null;
  });
  showLoginBtn && showLoginBtn.addEventListener('click', function(e){
    e.preventDefault();
    showSection(loginSection);
    editingUser = null;
  });

  // Password visibility toggles (delegated)
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.pass-toggle');
    if (!btn) return;
    const targetId = btn.getAttribute('data-target');
    const input = document.getElementById(targetId);
    if (!input) return;
    if (input.type === 'password') { input.type = 'text'; btn.textContent = '🙈'; }
    else { input.type = 'password'; btn.textContent = '👁️'; }
  });

  // Theme application utility
  const themes = {
    'light-green': {start:'#f4fbf2', mid:'#e6f2e6', end:'#eaf6ef'},
    'orange': {start:'#fff7ed', mid:'#ffedd5', end:'#fff1e6'},
    'lavender': {start:'#f7f3ff', mid:'#efe9ff', end:'#f5efff'}
    , 'teal': {start:'#e6fffb', mid:'#dffaf7', end:'#eafefc'}
    , 'sunset': {start:'#fff5f0', mid:'#fff0e6', end:'#fff8f4'}
    , 'dusk': {start:'#f3f0ff', mid:'#ece8ff', end:'#f6f4ff'}
    , 'mint': {start:'#f1fff4', mid:'#e7fff1', end:'#f5fff6'}
    , 'rose': {start:'#fff7fb', mid:'#fff1f5', end:'#fff8fb'}
    , 'dark': {start:'#0f1724', mid:'#0b1220', end:'#071226'}
  };
  function applyTheme(name){
    // persist theme name and notify other pages; actual CSS variable application
    // is handled centrally by `window.applyTheme` in nav.js
    localStorage.setItem('siteTheme', name);
    try{ window.dispatchEvent(new Event('themeChange')); }catch(e){}
    try{ if (typeof window.applyTheme === 'function') window.applyTheme(name); }catch(e){}
  }

  // Initialize theme
  const saved = localStorage.getItem('siteTheme') || 'light-green';
  applyTheme(saved);
  if (themeSelect) themeSelect.value = saved;
  themeSelect && themeSelect.addEventListener('change', function(){ applyTheme(themeSelect.value); });

  // Login handler
  loginForm && loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const username = (document.getElementById('username')||{}).value || '';
    const password = (document.getElementById('password')||{}).value || '';
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem('loggedInUser', username);
      // redirect to welcome page (no overlay)
      window.location.href = '/welcome.html?user=' + encodeURIComponent(username);
    } else {
      alert('Invalid username or password!');
    }
  });

  // Registration handler (create or update)
  registrationForm && registrationForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const regUsername = (document.getElementById('reg-username')||{}).value.trim();
    const regPassword = (document.getElementById('reg-password')||{}).value;
    const regConfirm = (document.getElementById('reg-confirm')||{}).value;
    const regContact = (document.getElementById('reg-contact')||{}).value.trim();
    const regGender = (document.getElementById('reg-gender')||{}).value;
    const regFull = (document.getElementById('reg-fullname')||{}).value.trim();
    const regAge = (document.getElementById('reg-age')||{}).value.trim();
    const regAddress = (document.getElementById('reg-address')||{}).value.trim();
    const regCity = (document.getElementById('reg-city')||{}).value.trim();
    const regState = (document.getElementById('reg-state')||{}).value.trim();
    const regPostal = (document.getElementById('reg-postal')||{}).value.trim();

    if (!regUsername || !regPassword || !regContact || !regGender || !regFull) {
      alert('Please fill required fields: username, password, full name and contact');
      return;
    }
    if (regPassword !== regConfirm) {
      alert('Passwords do not match');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingIndex = users.findIndex(u => u.username === regUsername);

    if (editingUser && editingUser === regUsername) {
      if (existingIndex !== -1) {
        users[existingIndex] = { username: regUsername, password: regPassword, contact: regContact, gender: regGender, fullname: regFull, age: regAge, address: regAddress, city: regCity, state: regState, postal: regPostal };
        localStorage.setItem('users', JSON.stringify(users));
        alert('Account updated');
        window.location.href = '/account';
        return;
      }
    }

    if (existingIndex !== -1) { alert('Username already exists. Please choose a different username.'); return; }

    users.push({ username: regUsername, password: regPassword, contact: regContact, gender: regGender, fullname: regFull, age: regAge, address: regAddress, city: regCity, state: regState, postal: regPostal });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! You can now log in.');
    showSection(loginSection);
  });

  // No automatic redirect on page load; login will redirect explicitly to the welcome page.

  // adjust nav behaviour (existing helper in other file may override)
  try{ document.querySelectorAll('#main-nav a').forEach(a=> a.addEventListener('click', ()=> document.getElementById('main-nav').classList.remove('open'))); }catch(e){}

});
