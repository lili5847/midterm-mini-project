// main.js - Shared functions across all pages

// Global items array (shared with menu.js)
window.items = [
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


window.cart = [];

// Initialize cart from localStorage
function initializeCart() {
    console.log('Initializing cart...');
    try {
        const cartData = localStorage.getItem('midnightCafeCart');
        if (cartData) {
            window.cart = JSON.parse(cartData);
            console.log('Cart loaded from storage:', window.cart.length, 'items');
        } else {
            window.cart = [];
            console.log('No cart found in storage, creating new cart');
        }
    } catch (error) {
        console.error('Error loading cart from storage:', error);
        window.cart = [];
    }
}

// Shared helper functions
function getItemDescription(item) {
  const descriptions = {
    'hot': 'Warm and comforting beverage',
    'cold': 'Refreshing and chilled drink',
    'dessert': 'Sweet treat to complement your drink'
  };
  return descriptions[item.category.toLowerCase()] || 'Delicious item from our menu';
}

// Add to cart function (basic version)
function addToCart(item) {
    console.log('addToCart called with:', item);
    
    // Make sure cart is initialized
    if (!window.cart) {
        initializeCart();
    }
    
    // Ensure item has required properties
    const cartItem = {
        ...item,
        id: item.id || Date.now(), // Unique ID
        originalId: item.originalId || item.id,
        name: item.name || 'Unknown Item',
        price: item.price || 0,
        image: item.image || 'https://via.placeholder.com/100/6f4e37/ffffff?text=No+Image',
        category: item.category || 'unknown',
        quantity: item.quantity || 1,
        customizations: item.customizations || {},
        finalPrice: item.finalPrice || item.price || 0
    };
    
    // Check if item already exists in cart
    const existingIndex = window.cart.findIndex(cartItem => 
        cartItem.originalId === item.originalId && 
        JSON.stringify(cartItem.customizations) === JSON.stringify(item.customizations)
    );
    
    if (existingIndex > -1) {
        // Update quantity of existing item
        window.cart[existingIndex].quantity += cartItem.quantity;
        window.cart[existingIndex].finalPrice = 
            (window.cart[existingIndex].finalPrice / (window.cart[existingIndex].quantity - cartItem.quantity)) * 
            window.cart[existingIndex].quantity;
    } else {
        // Add new item to cart
        window.cart.push(cartItem);
    }
    
    // Save to localStorage
    saveCartToStorage();
    
    // Update UI
    updateCartBadge();
    
    // Show notification
    showNotification(`${item.name} added to cart!`, 'success');
    
    return cartItem;
}

// Save cart to localStorage
function saveCartToStorage() {
    try {
        localStorage.setItem('midnightCafeCart', JSON.stringify(window.cart));
        console.log('Cart saved to localStorage:', window.cart.length, 'items');
    } catch (error) {
        console.error('Error saving cart to localStorage:', error);
    }
}

// Update cart badge
function updateCartBadge() {
    if (!window.cart) {
        initializeCart();
    }
    
    const totalItems = window.cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    console.log('Total cart items:', totalItems);
    
    // Update navbar badge
    const orderBtn = document.getElementById('orderCountBtn');
    if (orderBtn) {
        // Remove existing badge
        const existingBadge = orderBtn.querySelector('.badge');
        if (existingBadge) existingBadge.remove();
        
        if (totalItems > 0) {
            const badge = document.createElement('span');
            badge.className = 'badge bg-brown rounded-pill ms-1';
            badge.textContent = totalItems;
            orderBtn.appendChild(badge);
        }
    }
    
    return totalItems;
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'info'} 
                            alert-dismissible fade show position-fixed`;
    notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
    `;
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi ${type === 'success' ? 'bi-check-circle-fill' : 
                         type === 'warning' ? 'bi-exclamation-triangle-fill' : 
                         'bi-info-circle-fill'} me-2"></i>
            <div>${message}</div>
            <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Clear cart
function clearCart() {
    window.cart = [];
    saveCartToStorage();
    updateCartBadge();
    console.log('Cart cleared');
}

// Get cart total
function getCartTotal() {
    if (!window.cart || window.cart.length === 0) return 0;
    return window.cart.reduce((sum, item) => sum + (item.finalPrice || item.price || 0), 0);
}

// Initialize common elements
document.addEventListener('DOMContentLoaded', function() {
    console.log('Main.js initialized');
    
    // Always initialize cart on page load
    initializeCart();
    
    // Update cart badge on all pages
    updateCartBadge();
    
    // Initialize tooltips if Bootstrap is loaded
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
});