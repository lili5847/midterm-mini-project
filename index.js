let items = [
  {
    name:"cake",
    price:2.00,
    image:"img/cake.png",
    category:"dessert",
    id:1
  },
  {
    name:"Hot Chocolate",
    price:2.00,
    image:"img/HotChocolate.png",
    category:"hot",
    id:2
  },
  {
    name:"Latte",
    price:2.00,
    image:"img/Latte.png",
    category:"hot",
    id:3
  }
  ,
  {
    name:"Ice Latte",
    price:2.00,
    image:"img/ice-latte.png",
    category:"cold",
    id:4
  },
  {
    name:"Ice Soda",
    price:2.00,
    image:"img/drink.png",
    category:"cold",
    id:5
  },
  {
    name:"Pineapple Milkshake",
    price:2.00,
    image:"img/Pm.png",
    category:"cold",
    id:6
  },
  {
    name:"Mocha",
    price:2.00,
    image:"img/mocha.png",
    category:"hot",
    id:7
  },
  {
    name:" Hot Latte",
    price:2.00,
    image:"img/HL.png",
    category:"hot",
    id:8
  },
  {
    name:"Cold Tea",
    price:2.00,
    image:"img/Ctea.png",
    category:"cold",
    id:9
  },
  {
    name:"Tea",
    price:2.00,
    image:"img/tea.png",
    category:"hot",
    id:10
  },
  {
    name:"BlueBerry Soda",
    price:2.00,
    image:"img/soda.png",
    category:"cold",
    id:11
  },
  {
    name:"Set MilkTea",
    price:2.00,
    image:"img/milktea.png",
    category:"cold",
    id:12
  },
  {
    name:"Banana Milk",
    price:2.00,
    image:"img/milk.png",
    category:"cold",
    id:13
  },
  {
    name:"Milk with caramel Cream",
    price:2.00,
    image:"img/cream.png",
    category:"hot",
    id:14
  },
  {
    name:"Milk Tea",
    price:2.00,
    image:"img/bb.png",
    category:"cold",
    id:15
  },
  {
    name:"Macha",
    price:2.00,
    image:"img/macha.png",
    category:"cold",
    id:16
  },
  {
    name:"Macha Latte",
    price:2.00,
    image:"img/hmacha.png",
    category:"hot",
    id:17
  },
  {
    name:"Mochi",
    price:2.00,
    image:"img/mochi.png",
    category:"dessert",
    id:18
  },
  {
    name:"Strawberry Cake",
    price:2.00,
    image:"img/sCake.png",
    category:"dessert",
    id:19
  },
  {
    name:"Ice Cream",
    price:2.00,
    image:"img/ice-cream.png",
    category:"dessert",
    id:20
  },
  {
    name:"Rice Cake",
    price:2.00,
    image:"img/rc.png",
    category:"dessert",
    id:21
  },
  {
    name:"PanCake",
    price:2.00,
    image:"img/pc.png",
    category:"dessert",
    id:22
  },
  {
    name:"Expresso",
    price:2.00,
    image:"img/black.png",
    category:"hot",
    id:23
  },
  {
    name:"Banana toste",
    price:2.00,
    image:"img/bt.png",
    category:"dessert",
    id:24
  },
  {
    name:"Butter Cokies",
    price:2.00,
    image:"img/bbt.png",
    category:"dessert",
    id:25
  }
];


// Initialize the menu
function initializeMenu() {
  displayMenuItems(items);
  setupFilterButtons();
}

// Display all menu items
function displayMenuItems(itemsToDisplay) {
  const container = document.getElementById('card_container');
  container.innerHTML = '';
  
  if (itemsToDisplay.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="bi bi-cup-straw display-1 text-muted"></i>
        <h5 class="mt-3 text-muted">No items found</h5>
        <p class="text-muted">Try selecting a different category</p>
      </div>
    `;
    return;
  }
  
  itemsToDisplay.forEach(item => {
    const card = createMenuCard(item);
    container.innerHTML += card;
  });
}

// Create individual menu card
function createMenuCard(item) {
  const categoryIcon = getCategoryIcon(item.category);
  
  return `
    <div class="card coffee-card border-0 shadow-sm" style="width: 18rem;">
      <div class="position-relative overflow-hidden rounded-top">
        <!-- Image -->
        <img src="${item.image}" 
             class="card-img-top" 
             alt="${item.name}"
             style="height: 180px; object-fit: cover;">
        
        <!-- Category Badge -->
        <div class="position-absolute top-0 start-0 m-3">
          <span class="badge ${getCategoryBadgeClass(item.category)} px-3 py-1">
            <i class="bi bi-${categoryIcon} me-1"></i>
            ${item.category}
          </span>
        </div>
        
        <!-- Price Overlay -->
        <div class="position-absolute bottom-0 end-0 m-2 bg-brown text-light p-2 px-3 rounded-start shadow">
          <h5 class="mb-0">$${item.price}</h5>
        </div>
      </div>
      
      <div class="card-body p-4">
        <!-- Name -->
        <h5 class="card-title fw-bold text-dark mb-2">${item.name}</h5>
        
        <!-- Description -->
        <p class="card-text text-muted small mb-4">
          ${getItemDescription(item)}
        </p>
        
        <!-- Action Button -->
        <div class="d-grid">
          <button class="btn btn-brown rounded-pill" onclick="addToCart(${item.id})">
            <i class="bi bi-cart-plus me-2"></i> Add to Cart
          </button>
        </div>
        
        <!-- Quick Actions -->
        <div class="d-flex justify-content-center gap-3 mt-3">
          <button class="btn btn-sm btn-outline-brown rounded-circle" 
                  onclick="showItemDetails(${item.id})"
                  title="View details">
            <i class="bi bi-eye"></i>
          </button>
          <button class="btn btn-sm btn-outline-brown rounded-circle"
                  onclick="addToFavorites(${item.id})"
                  title="Add to favorites">
            <i class="bi bi-heart"></i>
          </button>
          <button class="btn btn-sm btn-outline-brown rounded-circle"
                  onclick="quickAddToCart(${item.id})"
                  title="Quick add">
            <i class="bi bi-lightning"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Helper function for category icons
function getCategoryIcon(category) {
  const icons = {
    'hot': 'thermometer-sun',
    'cold': 'snow',
    'dessert': 'cake'
  };
  return icons[category.toLowerCase()] || 'cup';
}

// Helper function for category badge classes
function getCategoryBadgeClass(category) {
  const classes = {
    'hot': 'bg-danger',
    'cold': 'bg-primary',
    'dessert': 'bg-warning text-dark'
  };
  return classes[category.toLowerCase()] || 'bg-secondary';
}

// Helper function for item descriptions
function getItemDescription(item) {
  const descriptions = {
    'hot': 'Warm and comforting beverage',
    'cold': 'Refreshing and chilled drink',
    'dessert': 'Sweet treat to complement your drink'
  };
  
  return descriptions[item.category.toLowerCase()] || 'Delicious item from our menu';
}

// Filter functionality
function setupFilterButtons() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Update active button styling
      filterButtons.forEach(btn => {
        btn.classList.remove('btn-dark', 'active');
        btn.classList.add('btn-outline-dark');
      });
      
      this.classList.remove('btn-outline-dark');
      this.classList.add('btn-dark', 'active');
      
      // Filter items
      const filter = this.getAttribute('data-filter');
      filterItems(filter);
    });
  });
}

// Filter items based on category
function filterItems(category) {
  let filteredItems;
  
  if (category === 'all') {
    filteredItems = items;
  } else {
    filteredItems = items.filter(item => 
      item.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  displayMenuItems(filteredItems);
}

// Cart functions (you can connect these to your existing cart)
function addToCart(itemId) {
  const item = items.find(i => i.id === itemId);
  if (!item) return;
  
  // Add to your cart logic here
  console.log('Adding to cart:', item);
  
  // Show notification
  showNotification(`Added ${item.name} to cart!`, 'success');
  
  // Optional: Update cart badge if you have one
  updateCartBadge();
}

function quickAddToCart(itemId) {
  const item = items.find(i => i.id === itemId);
  if (!item) return;
  
  console.log('Quick adding to cart:', item);
  showNotification(`${item.name} added!`, 'info');
  updateCartBadge();
}

function addToFavorites(itemId) {
  const item = items.find(i => i.id === itemId);
  if (!item) return;
  
  console.log('Added to favorites:', item);
  showNotification(`Added ${item.name} to favorites!`, 'info');
}

function showItemDetails(itemId) {
  const item = items.find(i => i.id === itemId);
  if (!item) return;
  
  // You can implement a modal or details view here
  console.log('Showing details for:', item);
  
  // Example modal implementation
  const modal = new bootstrap.Modal(document.getElementById('itemModal'));
  document.getElementById('modalItemName').textContent = item.name;
  document.getElementById('modalItemPrice').textContent = `$${item.price}`;
  document.getElementById('modalItemImage').src = item.image;
  document.getElementById('modalItemCategory').textContent = item.category;
  modal.show();
}

// Notification function
function showNotification(message, type = 'info') {
  // Create a simple notification
  const alert = document.createElement('div');
  alert.className = `alert alert-${type === 'success' ? 'success' : 'info'} 
                     position-fixed top-0 end-0 m-3 shadow`;
  alert.style.zIndex = '1055';
  alert.innerHTML = `
    <div class="d-flex align-items-center">
      <i class="bi bi-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
      ${message}
      <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert"></button>
    </div>
  `;
  
  document.body.appendChild(alert);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    alert.remove();
  }, 3000);
}

// Update cart badge (if you have one)
function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (badge) {
    const current = parseInt(badge.textContent) || 0;
    badge.textContent = current + 1;
    badge.classList.add('animate__animated', 'animate__bounce');
    
    // Remove animation class after animation completes
    setTimeout(() => {
      badge.classList.remove('animate__animated', 'animate__bounce');
    }, 1000);
  }
}

// Initialize the menu when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeMenu();
  
  // Set 'All' as active by default
  document.querySelector('.filter-btn[data-filter="all"]').click();
});

// CSS to add (for animations and custom styles)
const style = document.createElement('style');
style.textContent = `
  .coffee-card {
    border-radius: 12px;
    transition: all 0.3s ease;
    overflow: hidden;
  }
  
  .coffee-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important;
  }
  
  /* Custom colors */
  .text-brown { color: #6f4e37 !important; }
  .bg-brown { background-color: #6f4e37 !important; }
  .btn-brown { 
    background-color: #6f4e37;
    border-color: #6f4e37;
    color: white;
    transition: all 0.3s ease;
  }
  .btn-brown:hover {
    background-color: #5c4033;
    border-color: #5c4033;
    color: white;
    transform: scale(1.05);
  }
  .btn-outline-brown {
    color: #6f4e37;
    border-color: #6f4e37;
  }
  .btn-outline-brown:hover {
    background-color: #6f4e37;
    color: white;
  }
  
  /* Filter buttons active state */
  .filter-btn.active {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }
  
  /* Smooth transitions */
  .card-img-top {
    transition: transform 0.5s ease;
  }
  
  .coffee-card:hover .card-img-top {
    transform: scale(1.05);
  }
`;
document.head.appendChild(style);

// Add Bootstrap Icons if not already added
if (!document.querySelector('link[href*="bootstrap-icons"]')) {
  const iconsLink = document.createElement('link');
  iconsLink.rel = 'stylesheet';
  iconsLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css';
  document.head.appendChild(iconsLink);
}

// Optional: Add Animate.css for animations
const animateLink = document.createElement('link');
animateLink.rel = 'stylesheet';
animateLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';
document.head.appendChild(animateLink);