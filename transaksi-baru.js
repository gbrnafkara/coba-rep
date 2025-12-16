// Check if user is logged in
if (!localStorage.getItem('isLoggedIn')) {
  window.location.href = 'login.html';
}

// Update summary when product selected
document.querySelectorAll('.product-item').forEach(item => {
  item.addEventListener('click', function() {
    const radio = this.querySelector('input[type="radio"]');
    radio.checked = true;
    updateSummary();
  });
});

// Update summary when phone number changes
document.getElementById('phoneNumber').addEventListener('input', updateSummary);

function updateSummary() {
  const phoneNumber = document.getElementById('phoneNumber').value;
  const selectedProduct = document.querySelector('input[name="product"]:checked');
  
  if (selectedProduct) {
    const productItem = selectedProduct.closest('.product-item');
    const productName = productItem.querySelector('.product-name').textContent;
    const productPrice = productItem.getAttribute('data-price');
    
    document.getElementById('summaryProduct').textContent = productName;
    document.getElementById('summaryTotal').textContent = `Rp ${parseInt(productPrice).toLocaleString('id-ID')}`;
  }
  
  document.getElementById('summaryPhone').textContent = phoneNumber || '-';
}

// Handle form submission
document.getElementById('transactionForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const phoneNumber = document.getElementById('phoneNumber').value;
  const selectedProduct = document.querySelector('input[name="product"]:checked');
  
  if (!selectedProduct) {
    alert('Mohon pilih produk terlebih dahulu');
    return;
  }
  
  if (confirm('Apakah Anda yakin ingin memproses transaksi ini?')) {
    // Simulasi proses transaksi
    alert('Transaksi berhasil diproses!');
    window.location.href = 'dashboard.html';
  }
});

// Category switching
document.querySelectorAll('.category-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    
    // Here you would load different products based on category
    // For now, we'll just show an alert
    const category = this.getAttribute('data-category');
    console.log('Selected category:', category);
  });
});

function logout() {
  if (confirm('Apakah Anda yakin ingin logout?')) {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    window.location.href = 'login.html';
  }
}
