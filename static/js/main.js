document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('predictForm');
  const submitBtn = document.getElementById('submitBtn');
  const resultEl = document.getElementById('result');

  // Navbar adjustments for predictor page
  const navBar = document.getElementById('main-nav');
  if (navBar) {
    const liAuth = document.getElementById('li-auth');
    const liPredict = document.getElementById('li-predict');
    const liContact = document.getElementById('li-contact');
    const liLogout = document.getElementById('li-logout');
    const liWelcome = document.getElementById('li-welcome');



    // show username on page (welcome) — nav no longer displays username
    const user = localStorage.getItem('loggedInUser');

    // Adjust Account link target and Logout visibility based on login state
    const authLink = liAuth ? liAuth.querySelector('a') : null;
    if (user) {
      if (liAuth) { liAuth.style.display = ''; if (authLink) authLink.setAttribute('href','/account'); }
      if (liLogout) liLogout.style.display = '';
    } else {
      if (liAuth) { liAuth.style.display = ''; if (authLink) authLink.setAttribute('href','/auth'); }
      if (liLogout) liLogout.style.display = 'none';
    }

    // ensure logout is last
    if (liLogout) navBar.appendChild(liLogout);

    // hide current page link
    const path = window.location.pathname;
    if (path.startsWith('/predict') && liPredict) liPredict.style.display = 'none';
    if (path.startsWith('/contact') && liContact) liContact.style.display = 'none';
    if (path.startsWith('/auth') && liAuth) liAuth.style.display = 'none';

    // attach logout handler
    const navLogout = document.getElementById('nav-logout');
    if (navLogout && navLogout.dataset.logoutBound !== 'true') navLogout.addEventListener('click', function(e){
      e.preventDefault();
      localStorage.removeItem('loggedInUser');
      alert('Thank you for choosing us');
      window.location.href = '/auth';
    });
    if (navLogout) navLogout.dataset.logoutBound = 'true';
  }

  if(!form) return;

  form.addEventListener('submit', function(e){
    // Basic client-side validation for required numeric fields
    const required = ['N','P','K','rainfall'];
    let ok = true;
    for(const id of required){
      const el = document.getElementById(id);
      if(!el || el.value.trim() === ''){ ok = false; el && el.classList.add('invalid'); }
      else el.classList.remove('invalid');
    }
    if(!ok){
      e.preventDefault();
      resultEl.scrollIntoView({behavior:'smooth'});
      return;
    }

    // Disable button to avoid double submit and show small spinner
    submitBtn.disabled = true;
    const original = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Predicting...';
  });

  // Remove invalid class on input
  form.querySelectorAll('input').forEach(i=>{
    i.addEventListener('input', ()=> i.classList.remove('invalid'))
  });
});
