let currentStep = 1;

function nextStep(step) {
  // Validasi form sebelum lanjut
  const currentSection = document.getElementById(`step${currentStep}`);
  const inputs = currentSection.querySelectorAll('input[required], select[required], textarea[required]');
  
  let isValid = true;
  inputs.forEach(input => {
    if (!input.value) {
      isValid = false;
      input.style.borderColor = '#ff4444';
    } else {
      input.style.borderColor = '#e6e6e6';
    }
  });

  if (!isValid) {
    alert('Mohon lengkapi semua field yang wajib diisi');
    return;
  }

  // Update step
  document.getElementById(`step${currentStep}`).classList.remove('active');
  document.getElementById(`step${step}`).classList.add('active');
  
  // Update progress
  const steps = document.querySelectorAll('.step');
  steps.forEach((s, index) => {
    if (index < step) {
      s.classList.add('active');
    } else {
      s.classList.remove('active');
    }
  });

  currentStep = step;
  window.scrollTo(0, 0);
}

function prevStep(step) {
  document.getElementById(`step${currentStep}`).classList.remove('active');
  document.getElementById(`step${step}`).classList.add('active');
  
  const steps = document.querySelectorAll('.step');
  steps.forEach((s, index) => {
    if (index < step) {
      s.classList.add('active');
    } else {
      s.classList.remove('active');
    }
  });

  currentStep = step;
  window.scrollTo(0, 0);
}

document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Validasi password
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  
  if (password !== confirmPassword) {
    alert('Password tidak cocok!');
    return;
  }

  // Simulasi registrasi
  alert('Pendaftaran berhasil! Silakan login dengan akun Anda.');
  window.location.href = 'login.html';
});

// File upload preview
document.querySelectorAll('input[type="file"]').forEach(input => {
  input.addEventListener('change', function(e) {
    const fileName = e.target.files[0]?.name;
    if (fileName) {
      const label = e.target.nextElementSibling;
      label.querySelector('.file-text').textContent = fileName;
    }
  });
});
