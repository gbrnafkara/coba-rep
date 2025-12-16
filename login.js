document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  // Simulasi login
  if (username && password) {
    // Simpan status login
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('username', username);
    
    // Redirect ke dashboard
    window.location.href = 'dashboard.html';
  } else {
    alert('Mohon isi semua field');
  }
});
