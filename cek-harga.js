// Search functionality
function searchProduct() {
  const searchInput = document.getElementById('searchInput').value.toLowerCase();
  const cards = document.querySelectorAll('.result-card');
  
  cards.forEach(card => {
    const productName = card.querySelector('.product-name').textContent.toLowerCase();
    if (productName.includes(searchInput)) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// Filter by category
function filterCategory(category) {
  const cards = document.querySelectorAll('.result-card');
  const filterBtns = document.querySelectorAll('.filter-btn');
  
  // Update active button
  filterBtns.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  
  // Filter cards
  cards.forEach(card => {
    if (category === 'all') {
      card.style.display = 'flex';
    } else {
      const cardCategory = card.getAttribute('data-category');
      if (cardCategory === category) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    }
  });
}

// Search on Enter key
document.getElementById('searchInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    searchProduct();
  }
});