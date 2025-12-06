// menu.js - Menu page specific functionality

// Initialize menu
function initMenu() {
    console.log('Initializing menu...');
    
    if (!window.items) {
        console.error('Items array not found!');
        return;
    }
    
    // Make sure cart is initialized
    if (!window.cart) {
        console.log('Cart not initialized, calling initializeCart()');
        if (typeof initializeCart === 'function') {
            initializeCart();
        }
    }
    
    displayMenuItems(window.items);
    setupFilterButtons();
    setDefaultActiveFilter();
    updateCartBadge();
}

// Display menu items
function displayMenuItems(itemsToDisplay) {
    const container = document.getElementById('card_container');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (itemsToDisplay.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-cup-straw display-1 text-muted"></i>
                <h5 class="mt-3 text-muted">No items found</h5>
                <p class="text-muted">Try a different filter</p>
            </div>
        `;
        return;
    }
    
    itemsToDisplay.forEach(item => {
        const card = createMenuCard(item);
        container.innerHTML += card;
    });
    
    // Add event listeners to the new cards
    setupMenuCardListeners();
}

// Create menu card
function createMenuCard(item) {
    const description = getItemDescription(item);
    
    return `
        <div class="col-lg-4 col-md-6 col-sm-6 mb-4">
            <div class="card h-100 border-0 shadow-sm coffee-card" data-id="${item.id}">
                <div class="position-relative overflow-hidden rounded-top">
                    <img src="${item.image}" 
                         class="card-img-top" 
                         alt="${item.name}"
                         style="height: 200px; object-fit: cover;"
                         onerror="this.src='https://via.placeholder.com/400x200/6f4e37/ffffff?text=No+Image'">
                    <div class="position-absolute top-0 start-0 m-2">
                        <span class="badge ${getCategoryBadgeClass(item.category)}">
                            <i class="bi ${getCategoryIcon(item.category)} me-1"></i>
                            ${item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                        </span>
                    </div>
                    
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title fw-bold text-dark">${item.name}</h5>
                    <p class="card-text text-muted small mb-3">
                        ${description}
                    </p>
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between align-items-center">
                            <a href="details.html?id=${item.id}" class="btn btn-outline-brown btn-sm">
                                <i class="bi bi-gear me-1"></i> Customize
                            </a>
                            <button class="btn btn-brown btn-sm add-to-cart-btn" 
                                    data-id="${item.id}">
                                <i class="bi bi-cart-plus me-1"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Setup filter buttons
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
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

// Filter items
function filterItems(category) {
    console.log('Filtering by:', category);
    
    let filteredItems;
    
    if (category === 'all') {
        filteredItems = window.items;
    } else {
        filteredItems = window.items.filter(item => 
            item.category.toLowerCase() === category.toLowerCase()
        );
    }
    
    console.log('Filtered items:', filteredItems.length);
    displayMenuItems(filteredItems);
}

// Set default active filter
function setDefaultActiveFilter() {
    const allButton = document.querySelector('.filter-btn[data-filter="all"]');
    if (allButton) {
        allButton.classList.remove('btn-outline-dark');
        allButton.classList.add('btn-dark', 'active');
    }
}

// Setup menu card listeners
function setupMenuCardListeners() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const itemId = parseInt(this.getAttribute('data-id'));
            console.log('Add to cart clicked for item ID:', itemId);
            
            addToCartFromMenu(itemId);
        });
    });
}

// Add to cart from menu (basic version - no customizations)
function addToCartFromMenu(itemId) {
    console.log('Adding item to cart from menu:', itemId);
    
    const item = window.items.find(i => i.id === itemId);
    if (!item) {
        console.error('Item not found:', itemId);
        showNotification('Item not found!', 'error');
        return;
    }
    
    console.log('Found item:', item.name);
    
    // Create cart item with default customizations
    const cartItem = {
        ...item,
        id: Date.now(), // Unique cart ID
        originalId: item.id,
        quantity: 1,
        customizations: {
            size: item.category === 'dessert' ? 'regular' : 'medium',
            ...(item.category !== 'dessert' && { sweetness: 'normal' }),
            temperature: item.category === 'hot' ? 'hot' : 
                        item.category === 'cold' ? 'iced' : 'regular',
            extras: [],
            specialInstructions: ''
        },
        finalPrice: item.price
    };
    
    // Call the main.js addToCart function
    if (typeof window.addToCart === 'function') {
        window.addToCart(cartItem);
        
        // Show success animation
        const button = document.querySelector(`.add-to-cart-btn[data-id="${itemId}"]`);
        if (button) {
            const originalHTML = button.innerHTML;
            const originalClass = button.className;
            
            button.innerHTML = '<i class="bi bi-check2 me-1"></i> Added!';
            button.className = 'btn btn-success btn-sm';
            button.disabled = true;
            
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.className = originalClass;
                button.disabled = false;
            }, 1500);
        }
    } else {
        console.error('addToCart function not found!');
        showNotification('Error adding to cart. Please try again.', 'error');
    }
}

// Helper functions
function getCategoryBadgeClass(category) {
    const classes = {
        'hot': 'bg-danger',
        'cold': 'bg-primary',
        'dessert': 'bg-warning text-dark'
    };
    return classes[category.toLowerCase()] || 'bg-secondary';
}

function getCategoryIcon(category) {
    const icons = {
        'hot': 'bi-thermometer-high',
        'cold': 'bi-thermometer-low',
        'dessert': 'bi-cake'
    };
    return icons[category.toLowerCase()] || 'bi-cup';
}

function getItemDescription(item) {
    const descriptions = {
        'hot': 'Warm and comforting beverage, perfect for cozy moments',
        'cold': 'Refreshing and chilled drink to cool you down',
        'dessert': 'Sweet treat that pairs perfectly with any drink'
    };
    return descriptions[item.category.toLowerCase()] || 'Delicious item from our special menu';
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Menu page loaded');
    
    if (document.getElementById('card_container')) {
        initMenu();
    }
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .coffee-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .coffee-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
        }
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
});