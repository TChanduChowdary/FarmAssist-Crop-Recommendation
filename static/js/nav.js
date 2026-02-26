// Define applyTheme GLOBALLY and immediately so it's available to all scripts
window.applyTheme = function(name){
  const root = document.documentElement.style;
  if (name === 'lavender'){
    root.setProperty('--bg-start', '#f6f0ff');
    root.setProperty('--bg-mid', '#efe6ff');
    root.setProperty('--bg-end', '#f7f3ff');
    root.setProperty('--card-bg', 'linear-gradient(180deg,#ffffff,#fbf7ff)');
    root.setProperty('--accent', '#7c3aed');
    root.setProperty('--muted', '#6b5fa8');
    root.setProperty('--text', '#2a1f3d');
  } else if (name === 'orange'){
    root.setProperty('--bg-start', '#fff7ed');
    root.setProperty('--bg-mid', '#fff1e6');
    root.setProperty('--bg-end', '#fff6f0');
    root.setProperty('--card-bg', 'linear-gradient(180deg,#ffffff,#fff9f2)');
    root.setProperty('--accent', '#dd6b20');
    root.setProperty('--muted', '#9c6b3c');
    root.setProperty('--text', '#3a2b1f');
  } else if (name === 'teal'){
    root.setProperty('--bg-start', '#e6fffb');
    root.setProperty('--bg-mid', '#dffaf7');
    root.setProperty('--bg-end', '#eafefc');
    root.setProperty('--card-bg', 'linear-gradient(180deg,#ffffff,#f0fffd)');
    root.setProperty('--accent', '#0bc5ea');
    root.setProperty('--muted', '#2c7a7b');
    root.setProperty('--text', '#064e52');
  } else if (name === 'sunset'){
    root.setProperty('--bg-start', '#fff5f0');
    root.setProperty('--bg-mid', '#fff0e6');
    root.setProperty('--bg-end', '#fff8f4');
    root.setProperty('--card-bg', 'linear-gradient(180deg,#ffffff,#fff7f4)');
    root.setProperty('--accent', '#f6ad55');
    root.setProperty('--muted', '#9a6b4a');
    root.setProperty('--text', '#4a2c20');
  } else if (name === 'dusk'){
    root.setProperty('--bg-start', '#f3f0ff');
    root.setProperty('--bg-mid', '#ece8ff');
    root.setProperty('--bg-end', '#f6f4ff');
    root.setProperty('--card-bg', 'linear-gradient(180deg,#ffffff,#f7f5ff)');
    root.setProperty('--accent', '#6b46c1');
    root.setProperty('--muted', '#6b5fa8');
    root.setProperty('--text', '#2a1f3d');
  } else if (name === 'mint'){
    root.setProperty('--bg-start', '#f1fff4');
    root.setProperty('--bg-mid', '#e7fff1');
    root.setProperty('--bg-end', '#f5fff6');
    root.setProperty('--card-bg', 'linear-gradient(180deg,#ffffff,#f7fff8)');
    root.setProperty('--accent', '#38b2ac');
    root.setProperty('--muted', '#2c7a7b');
    root.setProperty('--text', '#064e52');
  } else if (name === 'rose'){
    root.setProperty('--bg-start', '#fff7fb');
    root.setProperty('--bg-mid', '#fff1f5');
    root.setProperty('--bg-end', '#fff8fb');
    root.setProperty('--card-bg', 'linear-gradient(180deg,#ffffff,#fff7fa)');
    root.setProperty('--accent', '#ed64a6');
    root.setProperty('--muted', '#9b6b7a');
    root.setProperty('--text', '#3b142a');
  } else if (name === 'dark'){
    root.setProperty('--bg-start', '#0f1724');
    root.setProperty('--bg-mid', '#0b1220');
    root.setProperty('--bg-end', '#071226');
    root.setProperty('--card-bg', 'linear-gradient(180deg,#0b1220,#071226)');
    root.setProperty('--accent', '#60a5fa');
    root.setProperty('--muted', '#94a3b8');
    root.setProperty('--text', '#e6eef8');
  } else {
    // default light-green
    root.setProperty('--bg-start', '#f4fbf2');
    root.setProperty('--bg-mid', '#e6f2e6');
    root.setProperty('--bg-end', '#eaf6ef');
    root.setProperty('--card-bg', 'linear-gradient(180deg,#ffffff,#f8fff8)');
    root.setProperty('--accent', '#2f855a');
    root.setProperty('--muted', '#6b7280');
    root.setProperty('--text', '#0b2f1a');
  }
};

// Apply saved theme immediately on page load (before DOMContentLoaded)
try{
  const theme = localStorage.getItem('siteTheme') || 'light-green';
  window.applyTheme(theme);
}catch(e){/* ignore */}

// Listen for theme changes from other pages
window.addEventListener('themeChange', function(){
  try{
    const theme = localStorage.getItem('siteTheme') || 'light-green';
    window.applyTheme(theme);
  }catch(e){/* ignore */}
});

// DOM-dependent code runs after page loads
document.addEventListener('DOMContentLoaded', function(){
  // Handle nav toggle
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      nav.classList.toggle('open');
      const expanded = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
    nav.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> nav.classList.remove('open')));
  }

  // Show/hide auth/logout links based on login state and adjust Account href
  try{
    const logged = !!localStorage.getItem('loggedInUser');
    const liLogout = document.getElementById('li-logout');
    const liAuth = document.getElementById('li-auth');
    const authLink = liAuth ? liAuth.querySelector('a') : null;
    if (logged) {
      if (liLogout) liLogout.style.display = '';
      if (liAuth) { liAuth.style.display = ''; if (authLink) authLink.setAttribute('href','/account'); }
    } else {
      if (liLogout) liLogout.style.display = 'none';
      if (liAuth) { liAuth.style.display = ''; if (authLink) authLink.setAttribute('href','/auth'); }
    }
    
    // attach global logout handler once
    const navLogout = document.getElementById('nav-logout');
    if (navLogout && navLogout.dataset.logoutBound !== 'true'){
      navLogout.addEventListener('click', function(e){ e.preventDefault(); localStorage.removeItem('loggedInUser'); alert('You have been logged out.'); window.location.href = '/auth'; });
      navLogout.dataset.logoutBound = 'true';
    }
  } catch(e){/* ignore */}
});
