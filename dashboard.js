// Check if user is logged in
if (!localStorage.getItem('isLoggedIn')) {
  window.location.href = 'login.html';
}

// Display username
const username = localStorage.getItem('username') || 'Agen';
document.getElementById('userName').textContent = username;

// Logout function
function logout() {
  if (confirm('Apakah Anda yakin ingin logout?')) {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    window.location.href = 'login.html';
  }
}

// Simple chart placeholder
const canvas = document.getElementById('transactionChart');
if (canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = 260;
  
  // Draw simple bar chart
  ctx.fillStyle = '#0067fd';
  const data = [120, 150, 180, 140, 200, 170, 190];
  const barWidth = canvas.width / data.length - 20;
  const maxValue = Math.max(...data);
  
  data.forEach((value, index) => {
    const barHeight = (value / maxValue) * (canvas.height - 40);
    const x = index * (barWidth + 20) + 10;
    const y = canvas.height - barHeight - 20;
    
    ctx.fillRect(x, y, barWidth, barHeight);
    
    // Draw labels
    ctx.fillStyle = '#61758d';
    ctx.font = '12px Plus Jakarta Sans';
    ctx.textAlign = 'center';
    ctx.fillText(['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'][index], x + barWidth/2, canvas.height - 5);
    
    ctx.fillStyle = '#0067fd';
  });
}
