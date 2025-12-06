// cart.js - Shopping cart functionality

// Initialize cart
function initCart() {
    console.log('Initializing cart page...');
    
    // Make sure cart is loaded from main.js
    if (!window.cart) {
        console.log('Cart not initialized, loading from storage...');
        if (typeof initializeCart === 'function') {
            initializeCart();
        } else {
            // Fallback: load directly from localStorage
            try {
                const cartData = localStorage.getItem('midnightCafeCart');
                window.cart = cartData ? JSON.parse(cartData) : [];
                console.log('Cart loaded directly:', window.cart.length, 'items');
            } catch (error) {
                console.error('Error loading cart:', error);
                window.cart = [];
            }
        }
    }
    
    displayCartItems();
    setupCartEventListeners();
    updateOrderSummary();
}

// Display cart items
function displayCartItems() {
    console.log('Displaying cart items, cart length:', window.cart ? window.cart.length : 0);
    
    const container = document.getElementById('cartItemsContainer');
    const emptyMessage = document.getElementById('emptyCartMessage');
    const itemCountBadge = document.getElementById('itemCountBadge');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (!window.cart || window.cart.length === 0) {
        console.log('Cart is empty');
        
        // Show empty cart message
        if (emptyMessage) emptyMessage.classList.remove('d-none');
        if (container) container.innerHTML = '';
        if (itemCountBadge) itemCountBadge.textContent = '0 items';
        if (checkoutBtn) checkoutBtn.disabled = true;
        
        return;
    }
    
    console.log('Cart has items, displaying...');
    
    // Hide empty cart message
    if (emptyMessage) emptyMessage.classList.add('d-none');
    
    // Update item count
    const totalItems = window.cart.reduce((sum, item) => sum + item.quantity, 0);
    if (itemCountBadge) {
        itemCountBadge.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
    }
    
    // Generate cart items HTML
    let cartHTML = '';
    window.cart.forEach((item, index) => {
        cartHTML += createCartItemHTML(item, index);
    });
    
    if (container) {
        container.innerHTML = cartHTML;
    }
    
    // Enable checkout button
    if (checkoutBtn) checkoutBtn.disabled = false;
    
    // Update event listeners for the new items
    updateCartItemEventListeners();
}

// Create cart item HTML
function createCartItemHTML(item, index) {
    // Format customizations
    const customizationsHTML = formatCustomizationsForDisplay(item.customizations);
    
    return `
        <div class="card mb-3 cart-item" data-index="${index}">
            <div class="card-body">
                <div class="row g-3">
                    <!-- Item Image -->
                    <div class="col-3 col-md-2">
                        <img src="${item.image}" 
                             alt="${item.name}" 
                             class="cart-item-image img-fluid rounded"
                             onerror="this.src='https://via.placeholder.com/100/6f4e37/ffffff?text=No+Image'">
                    </div>
                    
                    <!-- Item Details -->
                    <div class="col-9 col-md-10">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <h5 class="fw-bold mb-1">${item.name}</h5>
                                <p class="text-muted small mb-1">
                                    ${getItemDescription ? getItemDescription(item) : item.category}
                                </p>
                                
                                <!-- Customizations -->
                                ${customizationsHTML}
                                
                                <!-- Special Instructions -->
                                ${item.customizations?.specialInstructions ? `
                                <div class="mt-2">
                                    <small class="text-brown">
                                        <i class="bi bi-chat-left-text me-1"></i>
                                        ${item.customizations.specialInstructions}
                                    </small>
                                </div>
                                ` : ''}
                            </div>
                            
                            <!-- Price -->
                            <div class="text-end">
                                <h5 class="fw-bold">$${(item.finalPrice || item.price || 0).toFixed(2)}</h5>
                                <small class="text-muted">$${(item.price || 0).toFixed(2)} each</small>
                            </div>
                        </div>
                        
                        <!-- Quantity Controls -->
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <!-- Remove Button -->
                            <button class="btn btn-outline-danger btn-sm remove-item-btn" data-index="${index}">
                                <i class="bi bi-trash me-1"></i> Remove
                            </button>
                            
                            <!-- Quantity Controls -->
                            <div class="d-flex align-items-center">
                                <button class="btn btn-outline-brown btn-sm decrease-qty" data-index="${index}">
                                    <i class="bi bi-dash-lg"></i>
                                </button>
                                <span class="mx-3 fw-bold">${item.quantity || 1}</span>
                                <button class="btn btn-outline-brown btn-sm increase-qty" data-index="${index}">
                                    <i class="bi bi-plus-lg"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Format customizations for display
function formatCustomizationsForDisplay(customizations) {
    if (!customizations) return '';
    
    const badges = [];
    
    // Size badge
    if (customizations.size) {
        const sizeMap = {
            'small': 'Small',
            'medium': 'Medium',
            'large': 'Large',
            'regular': 'Regular'
        };
        badges.push(`<span class="badge bg-secondary customization-badge">${sizeMap[customizations.size] || customizations.size}</span>`);
    }
    
    // Sweetness badge
    if (customizations.sweetness) {
        const sweetnessMap = {
            'no-sugar': 'No Sugar',
            'less-sweet': 'Less Sweet',
            'normal': 'Normal Sweet',
            'extra-sweet': 'Extra Sweet'
        };
        badges.push(`<span class="badge bg-info text-dark customization-badge">${sweetnessMap[customizations.sweetness] || customizations.sweetness}</span>`);
    }
    
    // Temperature badge
    if (customizations.temperature) {
        const tempMap = {
            'hot': 'Hot',
            'warm': 'Warm',
            'iced': 'Iced',
            'extra-iced': 'Extra Iced'
        };
        badges.push(`<span class="badge bg-warning text-dark customization-badge">${tempMap[customizations.temperature] || customizations.temperature}</span>`);
    }
    
    // Extras badges
    if (customizations.extras && customizations.extras.length > 0) {
        const extraMap = {
            'whipped-cream': 'Whipped Cream',
            'vanilla-syrup': 'Vanilla',
            'caramel-drizzle': 'Caramel',
            'chocolate-sprinkles': 'Chocolate',
            'ice-cream-scoop': 'Ice Cream',
            'fruit-topping': 'Fruit',
            'nutella-drizzle': 'Nutella',
            'cinnamon-sprinkle': 'Cinnamon',
            'honey': 'Honey'
        };
        
        customizations.extras.forEach(extra => {
            badges.push(`<span class="badge bg-success customization-badge">+${extraMap[extra] || extra}</span>`);
        });
    }
    
    return badges.length > 0 ? 
        `<div class="mt-2">${badges.join('')}</div>` : '';
}

// Setup cart event listeners
function setupCartEventListeners() {
    // Order type toggle
    document.querySelectorAll('input[name="orderType"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const addressSection = document.getElementById('deliveryAddressSection');
            if (this.id === 'delivery') {
                addressSection.classList.remove('d-none');
                updateDeliveryFee();
            } else {
                addressSection.classList.add('d-none');
                updateDeliveryFee();
            }
            updateOrderSummary();
        });
    });
    
    // Pickup time selection
    const pickupTimeSelect = document.getElementById('pickupTime');
    const customTimeSection = document.getElementById('customTimeSection');
    
    if (pickupTimeSelect) {
        pickupTimeSelect.addEventListener('change', function() {
            if (this.value === 'custom') {
                customTimeSection.classList.remove('d-none');
            } else {
                customTimeSection.classList.add('d-none');
            }
        });
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', processCheckout);
    }
}

// Update cart item event listeners
function updateCartItemEventListeners() {
    // Remove buttons
    document.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            removeFromCart(index);
        });
    });
    
    // Quantity decrease buttons
    document.querySelectorAll('.decrease-qty').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            updateQuantity(index, -1);
        });
    });
    
    // Quantity increase buttons
    document.querySelectorAll('.increase-qty').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            updateQuantity(index, 1);
        });
    });
}

// Update quantity
function updateQuantity(index, change) {
    if (!window.cart || index < 0 || index >= window.cart.length) return;
    
    const item = window.cart[index];
    const newQuantity = item.quantity + change;
    
    if (newQuantity < 1) {
        // If quantity would be 0, remove item instead
        removeFromCart(index);
        return;
    }
    
    // Update quantity
    window.cart[index].quantity = newQuantity;
    
    // Recalculate price if needed
    if (item.finalPrice && item.quantity > 0) {
        const pricePerItem = item.finalPrice / item.quantity;
        window.cart[index].finalPrice = pricePerItem * newQuantity;
    }
    
    // Save and update UI
    if (typeof saveCartToStorage === 'function') {
        saveCartToStorage();
    } else {
        // Fallback
        localStorage.setItem('midnightCafeCart', JSON.stringify(window.cart));
    }
    
    displayCartItems();
    updateOrderSummary();
    
    // Update cart badge globally
    if (typeof updateCartBadge === 'function') {
        updateCartBadge();
    }
}

// Remove from cart
function removeFromCart(index) {
    if (!window.cart || index < 0 || index >= window.cart.length) return;
    
    const itemName = window.cart[index].name;
    window.cart.splice(index, 1);
    
    // Save cart
    if (typeof saveCartToStorage === 'function') {
        saveCartToStorage();
    } else {
        localStorage.setItem('midnightCafeCart', JSON.stringify(window.cart));
    }
    
    // Update UI
    displayCartItems();
    updateOrderSummary();
    
    // Update cart badge globally
    if (typeof updateCartBadge === 'function') {
        updateCartBadge();
    }
    
    // Show notification
    if (typeof showNotification === 'function') {
        showNotification(`${itemName} removed from cart`, 'warning');
    } else {
        alert(`${itemName} removed from cart`);
    }
}

// Update order summary
function updateOrderSummary() {
    if (!window.cart || window.cart.length === 0) {
        resetOrderSummary();
        return;
    }
    
    // Calculate subtotal
    const subtotal = window.cart.reduce((sum, item) => {
        return sum + (item.finalPrice || item.price || 0);
    }, 0);
    
    // Calculate tax (8.5%)
    const taxRate = 0.085;
    const tax = subtotal * taxRate;
    
    // Service fee (fixed)
    const serviceFee = 0.50;
    
    // Delivery fee (if delivery is selected)
    const isDelivery = document.getElementById('delivery')?.checked;
    const deliveryFee = isDelivery ? calculateDeliveryFee() : 0;
    
    // Total
    const total = subtotal + tax + serviceFee + deliveryFee;
    
    // Update display
    const subtotalEl = document.getElementById('subtotalAmount');
    const taxEl = document.getElementById('taxAmount');
    const serviceFeeEl = document.getElementById('serviceFeeAmount');
    const totalEl = document.getElementById('totalAmount');
    
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (serviceFeeEl) serviceFeeEl.textContent = `$${serviceFee.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    
    // Update delivery fee in display if delivery is selected
    if (isDelivery) {
        updateDeliveryFeeDisplay(deliveryFee);
    } else {
        // Remove delivery fee line if it exists
        const deliveryFeeEl = document.getElementById('deliveryFeeAmount');
        if (deliveryFeeEl) {
            deliveryFeeEl.parentElement.remove();
        }
    }
}

// Calculate delivery fee (simplified)
function calculateDeliveryFee() {
    if (!window.cart || window.cart.length === 0) return 0;
    
    const subtotal = window.cart.reduce((sum, item) => {
        return sum + (item.finalPrice || item.price || 0);
    }, 0);
    
    if (subtotal > 20) {
        return 0; // Free delivery for orders over $20
    } else {
        return 3.50; // Standard delivery fee
    }
}

// Update delivery fee display
function updateDeliveryFeeDisplay(fee) {
    let deliveryFeeEl = document.getElementById('deliveryFeeAmount');
    
    if (!deliveryFeeEl) {
        // Create delivery fee line
        const summaryDiv = document.querySelector('.card-body .mb-4');
        const serviceFeeLine = document.querySelector('#serviceFeeAmount').parentElement;
        
        const deliveryLine = document.createElement('div');
        deliveryLine.className = 'd-flex justify-content-between mb-2';
        deliveryLine.innerHTML = `
            <span class="text-muted">Delivery Fee</span>
            <span id="deliveryFeeAmount">$${fee.toFixed(2)}</span>
        `;
        
        // Insert after service fee
        serviceFeeLine.parentNode.insertBefore(deliveryLine, serviceFeeLine.nextSibling);
    } else {
        deliveryFeeEl.textContent = `$${fee.toFixed(2)}`;
    }
}

// Reset order summary
function resetOrderSummary() {
    const subtotalEl = document.getElementById('subtotalAmount');
    const taxEl = document.getElementById('taxAmount');
    const totalEl = document.getElementById('totalAmount');
    
    if (subtotalEl) subtotalEl.textContent = '$0.00';
    if (taxEl) taxEl.textContent = '$0.00';
    if (totalEl) totalEl.textContent = '$0.00';
    
    // Remove delivery fee line if it exists
    const deliveryFeeEl = document.getElementById('deliveryFeeAmount');
    if (deliveryFeeEl) {
        deliveryFeeEl.parentElement.remove();
    }
}

// Process checkout
function processCheckout() {
    if (!window.cart || window.cart.length === 0) {
        if (typeof showNotification === 'function') {
            showNotification('Your cart is empty!', 'warning');
        } else {
            alert('Your cart is empty!');
        }
        return;
    }
    
    // Get order details
    const orderType = document.querySelector('input[name="orderType"]:checked').id;
    const pickupTime = document.getElementById('pickupTime').value;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').id;
    const orderNotes = document.getElementById('orderNotes').value;
    const deliveryAddress = orderType === 'delivery' ? 
        document.getElementById('deliveryAddress').value : null;
    
    // Create order object
    const order = {
        id: generateOrderId(),
        items: [...window.cart],
        orderType: orderType,
        pickupTime: pickupTime,
        paymentMethod: paymentMethod,
        orderNotes: orderNotes,
        deliveryAddress: deliveryAddress,
        timestamp: new Date().toISOString(),
        status: 'pending'
    };
    
    console.log('Order placed:', order);
    
    // Save order to localStorage (for demo purposes)
    saveOrder(order);
    
    // Show success modal
    const orderNumberEl = document.getElementById('orderNumber');
    const waitTimeEl = document.getElementById('waitTime');
    
    if (orderNumberEl) orderNumberEl.textContent = order.id;
    if (waitTimeEl) {
        const waitTime = orderType === 'delivery' ? '25-35 minutes' : '15-20 minutes';
        waitTimeEl.textContent = waitTime;
    }
    
    // Show modal
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();
}

// Generate order ID
function generateOrderId() {
    return 'MC' + Date.now().toString().slice(-6);
}

// Save order to localStorage
function saveOrder(order) {
    try {
        const orders = JSON.parse(localStorage.getItem('midnightCafeOrders') || '[]');
        orders.push(order);
        localStorage.setItem('midnightCafeOrders', JSON.stringify(orders));
        console.log('Order saved to localStorage');
    } catch (error) {
        console.error('Error saving order:', error);
    }
}

// Clear cart after successful order
function clearCart() {
    if (typeof window.clearCart === 'function') {
        window.clearCart();
    } else {
        window.cart = [];
        localStorage.removeItem('midnightCafeCart');
    }
    
    displayCartItems();
    updateOrderSummary();
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('successModal'));
    if (modal) modal.hide();
    
    // Redirect to home page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cart page loaded');
    
    if (document.getElementById('cartItemsContainer')) {
        initCart();
    }
});