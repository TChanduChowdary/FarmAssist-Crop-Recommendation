document.addEventListener('DOMContentLoaded', function(){
  const acctUsername = document.getElementById('acct-username');
  const acctContact = document.getElementById('acct-contact');
  const acctGender = document.getElementById('acct-gender');
  const acctFull = document.getElementById('acct-fullname');
  const acctAge = document.getElementById('acct-age');
  const acctAddress = document.getElementById('acct-address');
  const acctCity = document.getElementById('acct-city');
  const acctState = document.getElementById('acct-state');
  const acctPostal = document.getElementById('acct-postal');
  const acctEdit = document.getElementById('acct-edit');
  const acctLogout = document.getElementById('acct-logout');
  const themeSelect = document.getElementById('theme-select');
  const editForm = document.getElementById('account-edit-form');
  const editContact = document.getElementById('edit-contact');
  const editFull = document.getElementById('edit-fullname');
  const editAge = document.getElementById('edit-age');
  const editAddress = document.getElementById('edit-address');
  const editCity = document.getElementById('edit-city');
  const editState = document.getElementById('edit-state');
  const editPostal = document.getElementById('edit-postal');
  const editGender = document.getElementById('edit-gender');
  const editPassword = document.getElementById('edit-password');
  const saveBtn = document.getElementById('save-account');
  const cancelBtn = document.getElementById('cancel-edit');

  function loadUser(){
    const username = localStorage.getItem('loggedInUser');
    if (!username){ window.location.href = '/auth'; return; }
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === username);
    if (!user){ window.location.href = '/auth'; return; }
    acctUsername.textContent = user.username;
    acctFull.textContent = user.fullname || '-';
    acctContact.textContent = user.contact || '-';
    acctGender.textContent = (user.gender || '-').replace('_',' ');
    acctAge.textContent = user.age || '-';
    acctAddress.textContent = user.address || '-';
    acctCity.textContent = user.city || '-';
    acctState.textContent = user.state || '-';
    acctPostal.textContent = user.postal || '-';
    // sync selector
    if (themeSelect) themeSelect.value = localStorage.getItem('siteTheme') || 'light-green';
  }

  acctEdit && acctEdit.addEventListener('click', function(){
    const username = localStorage.getItem('loggedInUser');
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === username);
    if (!user) return;
    editFull.value = user.fullname || '';
    editContact.value = user.contact || '';
    editGender.value = user.gender || '';
    editAge.value = user.age || '';
    editAddress.value = user.address || '';
    editCity.value = user.city || '';
    editState.value = user.state || '';
    editPostal.value = user.postal || '';
    editPassword.value = user.password || '';
    editForm.classList.remove('hidden');
    acctEdit.classList.add('hidden');
  });

  saveBtn && saveBtn.addEventListener('click', function(){
    const username = localStorage.getItem('loggedInUser');
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const idx = users.findIndex(u => u.username === username);
    if (idx === -1) return;
    users[idx].fullname = editFull.value.trim();
    users[idx].contact = editContact.value.trim();
    users[idx].gender = editGender.value;
    users[idx].age = editAge.value;
    users[idx].address = editAddress.value.trim();
    users[idx].city = editCity.value.trim();
    users[idx].state = editState.value.trim();
    users[idx].postal = editPostal.value.trim();
    if (editPassword.value) users[idx].password = editPassword.value;
    localStorage.setItem('users', JSON.stringify(users));
    alert('Account updated');
    editForm.classList.add('hidden');
    acctEdit.classList.remove('hidden');
    loadUser();
  });

  cancelBtn && cancelBtn.addEventListener('click', function(){ editForm.classList.add('hidden'); acctEdit.classList.remove('hidden'); });

  acctLogout && acctLogout.addEventListener('click', function(e){ e && e.preventDefault(); localStorage.removeItem('loggedInUser'); alert('You have been logged out.'); window.location.href = '/auth'; });

  if (themeSelect){
    themeSelect.addEventListener('change', function(){
      // Persist the chosen theme and notify other pages; actual CSS updates
      // are applied centrally by `window.applyTheme` in nav.js
      localStorage.setItem('siteTheme', themeSelect.value);
      try{ window.dispatchEvent(new Event('themeChange')); }catch(e){}
      try{ if (typeof window.applyTheme === 'function') window.applyTheme(themeSelect.value); }catch(e){}
    });
  }

  loadUser();
});
