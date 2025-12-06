// details.js - Separate details page functionality

// Global variables
let currentItem = null;

// Get item ID from URL
function getItemIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    console.log('URL ID parameter:', id);
    return id ? parseInt(id) : null;
}

// Load and display item details
function loadItemDetails() {
    console.log('loadItemDetails called');
    console.log('window.items exists:', !!window.items);
    
    const itemId = getItemIdFromURL();
    console.log('Item ID from URL:', itemId);
    
    if (!itemId) {
        showError('No item specified. Please select an item from the menu.');
        return;
    }
    
    // Check if items array exists
    if (!window.items || !Array.isArray(window.items)) {
        console.error('ERROR: window.items is not defined or not an array');
        showError('Menu data not loaded. Please go back to menu and try again.');
        return;
    }
    
    // Get item from shared items array
    currentItem = window.items.find(i => i.id === itemId);
    console.log('Found item:', currentItem);
    
    if (!currentItem) {
        console.error('ERROR: Item with ID', itemId, 'not found in items array');
        showError(`Item not found (ID: ${itemId}). Please select a valid item.`);
        return;
    }
    
    displayItemDetails(currentItem);
}

// Display item details
function displayItemDetails(item) {
    console.log('Displaying item:', item.name);
    console.log('Item category:', item.category);
    
    const container = document.getElementById('detailsContainer');
    
    // Get description
    let description = '';
    if (typeof getItemDescription === 'function') {
        description = getItemDescription(item);
    } else {
        description = 'A delicious ' + item.category + ' item';
    }
    
    // Check if item is dessert (hide sweetness for desserts)
    const isDessert = item.category.toLowerCase() === 'dessert';
    
    container.innerHTML = `
        <div class="row g-4">
            <!-- Left Column: Image and Basic Info -->
            <div class="col-lg-5">
                <div class="card border-0 shadow-sm">
                    <img src="${item.image}" 
                         class="card-img-top rounded" 
                         alt="${item.name}"
                         style="height: 400px; object-fit: cover;"
                         onerror="this.src='https://via.placeholder.com/400x400/6f4e37/ffffff?text=No+Image'">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-3">
                            <div>
                                <h2 class="fw-bold">${item.name}</h2>
                                <span class="badge bg-brown fs-6">${item.category.toUpperCase()}</span>
                            </div>
                            <h3 class="text-brown fw-bold">$${item.price.toFixed(2)}</h3>
                        </div>
                        <p class="text-muted">${description}</p>
                    </div>
                </div>
            </div>
            
            <!-- Right Column: Customization Options -->
            <div class="col-lg-7">
                <div class="card border-0 shadow-sm h-100">
                    <div class="card-body">
                        <h3 class="card-title mb-4">Customize Your Order</h3>
                        
                        <!-- Size Selection -->
                        <div class="mb-4">
                            <h5 class="fw-bold mb-3">Size</h5>
                            <div class="d-flex flex-wrap gap-2" id="sizeOptions">
                                ${generateSizeOptionsHTML(item)}
                            </div>
                        </div>
                        
                        <!-- Sweetness Level (Hidden for desserts) -->
                        ${!isDessert ? `
                        <div class="mb-4">
                            <h5 class="fw-bold mb-3">Sweetness Level</h5>
                            <div class="d-flex flex-wrap gap-2" id="sweetnessOptions">
                                ${generateSweetnessOptionsHTML()}
                            </div>
                        </div>
                        ` : ''}
                        
                        <!-- Temperature (Hidden for desserts) -->
                        ${item.category !== 'dessert' ? `
                        <div class="mb-4">
                            <h5 class="fw-bold mb-3">Temperature</h5>
                            <div class="d-flex flex-wrap gap-2" id="temperatureOptions">
                                ${generateTemperatureOptionsHTML(item.category)}
                            </div>
                        </div>
                        ` : ''}
                        
                        <!-- Additional Options -->
                        <div class="mb-4">
                            <h5 class="fw-bold mb-3">Add Extras</h5>
                            <div class="row g-2" id="additionalOptions">
                                ${generateAdditionalOptionsHTML(item.category)}
                            </div>
                        </div>
                        
                        <!-- Quantity -->
                        <div class="mb-4">
                            <h5 class="fw-bold mb-3">Quantity</h5>
                            <div class="d-flex align-items-center" style="max-width: 200px;">
                                <button type="button" class="btn btn-outline-brown" id="decreaseQty">
                                    <i class="bi bi-dash-lg"></i>
                                </button>
                                <input type="number" class="form-control text-center mx-2" 
                                       id="quantityInput" value="1" min="1" readonly>
                                <button type="button" class="btn btn-outline-brown" id="increaseQty">
                                    <i class="bi bi-plus-lg"></i>
                                </button>
                            </div>
                        </div>
                        
                        <!-- Special Instructions -->
                        <div class="mb-4">
                            <h5 class="fw-bold mb-3">Special Instructions</h5>
                            <textarea class="form-control" id="specialInstructions" 
                                      rows="3" placeholder="Any special requests..."></textarea>
                        </div>
                        
                        <!-- Price Summary -->
                        <div class="card bg-light mb-4">
                            <div class="card-body">
                                <h5 class="fw-bold mb-3">Price Summary</h5>
                                <div class="row">
                                    <div class="col-6">
                                        <p class="mb-2">Base Price:</p>
                                        <p class="mb-2">Size Upgrade:</p>
                                        <p class="mb-2">Extras:</p>
                                        <hr>
                                        <p class="fw-bold">Total:</p>
                                    </div>
                                    <div class="col-6 text-end">
                                        <p class="mb-2" id="summaryBasePrice">$${item.price.toFixed(2)}</p>
                                        <p class="mb-2" id="summarySizePrice">+$0.00</p>
                                        <p class="mb-2" id="summaryExtrasPrice">+$0.00</p>
                                        <hr>
                                        <p class="fw-bold" id="summaryTotalPrice">$${item.price.toFixed(2)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Action Buttons -->
                        <div class="d-flex gap-3">
                            <a href="menu.html" class="btn btn-outline-brown flex-grow-1">
                                <i class="bi bi-arrow-left me-2"></i>Back to Menu
                            </a>
                            <button type="button" class="btn btn-brown flex-grow-1" id="addToCartBtn">
                                <i class="bi bi-cart-plus me-2"></i>Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Initialize selections (no sweetness for desserts)
    window.currentSelections = {
        size: isDessert ? 'regular' : 'medium',
        // Only add sweetness if not dessert
        ...(!isDessert && { sweetness: 'normal' }),
        temperature: item.category === 'hot' ? 'hot' : 'iced',
        extras: [],
        quantity: 1,
        specialInstructions: ''
    };
    
    // Setup event listeners AFTER the HTML is rendered
    setTimeout(() => {
        setupEventListeners();
        // Update price summary initially
        updatePriceSummary();
    }, 100);
}

// Setup event listeners
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Quantity buttons
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => changeQuantity(-1));
    }
    
    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => changeQuantity(1));
    }
    
    // Add to cart button
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', addToCartWithCustomizations);
    }
    
    // Size options - USE EVENT DELEGATION
    const sizeOptionsContainer = document.getElementById('sizeOptions');
    if (sizeOptionsContainer) {
        sizeOptionsContainer.addEventListener('click', function(e) {
            const sizeBtn = e.target.closest('.size-option');
            if (sizeBtn) {
                const sizeId = sizeBtn.getAttribute('data-size');
                const price = parseFloat(sizeBtn.getAttribute('data-price')) || 0;
                selectSize(sizeId, price);
            }
        });
    }
    
    // Sweetness options - USE EVENT DELEGATION
    const sweetnessOptionsContainer = document.getElementById('sweetnessOptions');
    if (sweetnessOptionsContainer) {
        sweetnessOptionsContainer.addEventListener('click', function(e) {
            const sweetnessBtn = e.target.closest('.sweetness-option');
            if (sweetnessBtn) {
                const sweetnessId = sweetnessBtn.getAttribute('data-sweetness');
                selectSweetness(sweetnessId);
            }
        });
    }
    
    // Temperature options - USE EVENT DELEGATION
    const temperatureOptionsContainer = document.getElementById('temperatureOptions');
    if (temperatureOptionsContainer) {
        temperatureOptionsContainer.addEventListener('click', function(e) {
            const tempBtn = e.target.closest('.temperature-option');
            if (tempBtn) {
                const tempId = tempBtn.getAttribute('data-temperature');
                selectTemperature(tempId);
            }
        });
    }
    
    // Extra options
    document.querySelectorAll('.extra-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const extraId = this.id;
            const price = parseFloat(this.getAttribute('data-price')) || 0;
            toggleExtra(extraId, price);
        });
    });
    
    console.log('Event listeners setup complete');
}

// Generate HTML functions
function generateSizeOptionsHTML(item) {
    const isDessert = item.category.toLowerCase() === 'dessert';
    
    if (isDessert) {
        return `
            <button type="button" class="btn btn-outline-dark option-btn size-option selected" 
                    data-size="regular" data-price="0">
                Regular Portion<br>
                <small>Standard serving</small>
            </button>
            <button type="button" class="btn btn-outline-dark option-btn size-option" 
                    data-size="large" data-price="1.50">
                Large Portion<br>
                <small>+$1.50</small>
            </button>
        `;
    }
    
    const sizes = [
        { id: 'small', label: 'Small (12oz)', price: 0 },
        { id: 'medium', label: 'Medium (16oz)', price: 0.50 },
        { id: 'large', label: 'Large (20oz)', price: 1.00 }
    ];
    
    return sizes.map(size => `
        <button type="button" class="btn btn-outline-dark option-btn size-option ${size.id === 'medium' ? 'selected' : ''}" 
                data-size="${size.id}" data-price="${size.price}">
            ${size.label}<br>
            <small>${size.price > 0 ? `+$${size.price.toFixed(2)}` : 'No extra charge'}</small>
        </button>
    `).join('');
}

function generateSweetnessOptionsHTML() {
    const sweetnessLevels = [
        { id: 'no-sugar', label: 'No Sugar' },
        { id: 'less-sweet', label: 'Less Sweet (25%)' },
        { id: 'normal', label: 'Normal' },
        { id: 'extra-sweet', label: 'Extra Sweet (+50%)' }
    ];
    
    return sweetnessLevels.map(level => `
        <button type="button" class="btn btn-outline-dark option-btn sweetness-option ${level.id === 'normal' ? 'selected' : ''}" 
                data-sweetness="${level.id}">
            ${level.label}
        </button>
    `).join('');
}

function generateTemperatureOptionsHTML(category) {
    if (category === 'hot') {
        return `
            <button type="button" class="btn btn-outline-dark option-btn temperature-option selected" 
                    data-temperature="hot">
                Hot
            </button>
            <button type="button" class="btn btn-outline-dark option-btn temperature-option" 
                    data-temperature="warm">
                Warm
            </button>
        `;
    } else if (category === 'cold') {
        return `
            <button type="button" class="btn btn-outline-dark option-btn temperature-option selected" 
                    data-temperature="iced">
                Iced
            </button>
            <button type="button" class="btn btn-outline-dark option-btn temperature-option" 
                    data-temperature="extra-iced">
                Extra Iced
            </button>
        `;
    }
    return '';
}

function generateAdditionalOptionsHTML(category) {
    const isDessert = category.toLowerCase() === 'dessert';
    
    // Base extras array
    const extras = [
        { id: 'whipped-cream', label: 'Whipped Cream', price: 0.50, icon: 'cloud' },
        { id: 'vanilla-syrup', label: 'Vanilla Syrup', price: 0.75, icon: 'droplet' },
        { id: 'caramel-drizzle', label: 'Caramel Drizzle', price: 0.75, icon: 'droplet' },
        { id: 'chocolate-sprinkles', label: 'Chocolate Sprinkles', price: 0.50, icon: 'circle' }
    ];
    
    // Add dessert-specific extras
    if (isDessert) {
        extras.push(
            { id: 'ice-cream-scoop', label: 'Ice Cream Scoop', price: 1.50, icon: 'snow' },
            { id: 'fruit-topping', label: 'Fresh Fruit Topping', price: 1.00, icon: 'apple' },
            { id: 'nutella-drizzle', label: 'Nutella Drizzle', price: 0.75, icon: 'droplet-fill' }
        );
    } else {
        // Add drink-specific extras
        extras.push(
            { id: 'cinnamon-sprinkle', label: 'Cinnamon Sprinkle', price: 0.25, icon: 'flower1' },
            { id: 'honey', label: 'Honey', price: 0.50, icon: 'droplet-half' }
        );
    }
    
    return extras.map(extra => `
        <div class="col-md-6 mb-2">
            <input type="checkbox" class="extra-checkbox" id="${extra.id}" 
                   data-price="${extra.price}">
            <label for="${extra.id}" class="extra-label btn btn-outline-dark w-100 p-3 text-start">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <i class="bi bi-${extra.icon} me-2"></i>
                        ${extra.label}
                    </div>
                    <span class="badge bg-brown">+$${extra.price.toFixed(2)}</span>
                </div>
            </label>
        </div>
    `).join('');
}

// Selection functions
function selectSize(sizeId, price) {
    console.log('selectSize called:', sizeId, price);
    
    // Remove selected class from all size buttons
    document.querySelectorAll('.size-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Add selected class to clicked button
    const clickedBtn = document.querySelector(`.size-option[data-size="${sizeId}"]`);
    if (clickedBtn) {
        clickedBtn.classList.add('selected');
    }
    
    // Update selections
    if (window.currentSelections) {
        window.currentSelections.size = sizeId;
        updatePriceSummary();
    }
}

function selectSweetness(sweetnessId) {
    console.log('selectSweetness called:', sweetnessId);
    
    document.querySelectorAll('.sweetness-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    const clickedBtn = document.querySelector(`.sweetness-option[data-sweetness="${sweetnessId}"]`);
    if (clickedBtn) {
        clickedBtn.classList.add('selected');
    }
    
    if (window.currentSelections) {
        window.currentSelections.sweetness = sweetnessId;
    }
}

function selectTemperature(tempId) {
    console.log('selectTemperature called:', tempId);
    
    document.querySelectorAll('.temperature-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    const clickedBtn = document.querySelector(`.temperature-option[data-temperature="${tempId}"]`);
    if (clickedBtn) {
        clickedBtn.classList.add('selected');
    }
    
    if (window.currentSelections) {
        window.currentSelections.temperature = tempId;
    }
}

function toggleExtra(extraId, price) {
    console.log('toggleExtra called:', extraId, price);
    
    if (!window.currentSelections) return;
    
    const index = window.currentSelections.extras.indexOf(extraId);
    
    if (index > -1) {
        window.currentSelections.extras.splice(index, 1);
    } else {
        window.currentSelections.extras.push(extraId);
    }
    
    updatePriceSummary();
}

function changeQuantity(amount) {
    console.log('changeQuantity called:', amount);
    
    const input = document.getElementById('quantityInput');
    if (!input) return;
    
    let current = parseInt(input.value) || 1;
    current = Math.max(1, current + amount);
    input.value = current;
    
    if (window.currentSelections) {
        window.currentSelections.quantity = current;
        updatePriceSummary();
    }
}

// Price calculation functions
function updatePriceSummary() {
    console.log('updatePriceSummary called');
    
    if (!currentItem || !window.currentSelections) {
        console.error('Missing item or selections');
        return;
    }
    
    const basePrice = parseFloat(currentItem.price) || 0;
    
    // Handle size price
    const isDessert = currentItem.category.toLowerCase() === 'dessert';
    let sizePrice = 0;
    
    if (isDessert) {
        // Dessert size pricing
        const dessertSizes = {
            'regular': 0,
            'large': 1.50
        };
        sizePrice = dessertSizes[window.currentSelections.size] || 0;
    } else {
        // Drink size pricing
        const drinkSizes = { small: 0, medium: 0.5, large: 1.0 };
        sizePrice = drinkSizes[window.currentSelections.size] || 0;
    }
    
    // Calculate extras price
    const extrasPrice = calculateExtrasPrice();
    const quantity = window.currentSelections.quantity || 1;
    
    const totalPrice = (basePrice + sizePrice + extrasPrice) * quantity;
    
    console.log('Price calculation:', {
        basePrice,
        sizePrice,
        extrasPrice,
        quantity,
        totalPrice
    });
    
    // Update display
    const basePriceEl = document.getElementById('summaryBasePrice');
    const sizePriceEl = document.getElementById('summarySizePrice');
    const extrasPriceEl = document.getElementById('summaryExtrasPrice');
    const totalPriceEl = document.getElementById('summaryTotalPrice');
    
    if (basePriceEl) basePriceEl.textContent = `$${basePrice.toFixed(2)}`;
    if (sizePriceEl) sizePriceEl.textContent = sizePrice > 0 ? `+$${sizePrice.toFixed(2)}` : '+$0.00';
    if (extrasPriceEl) extrasPriceEl.textContent = extrasPrice > 0 ? `+$${extrasPrice.toFixed(2)}` : '+$0.00';
    if (totalPriceEl) totalPriceEl.textContent = `$${totalPrice.toFixed(2)}`;
}

function calculateExtrasPrice() {
    if (!window.currentSelections || !window.currentSelections.extras) return 0;
    
    const extras = {
        'whipped-cream': 0.50,
        'vanilla-syrup': 0.75,
        'caramel-drizzle': 0.75,
        'chocolate-sprinkles': 0.50,
        'ice-cream-scoop': 1.50,
        'fruit-topping': 1.00,
        'nutella-drizzle': 0.75,
        'cinnamon-sprinkle': 0.25,
        'honey': 0.50
    };
    
    const total = window.currentSelections.extras.reduce((sum, extraId) => {
        return sum + (extras[extraId] || 0);
    }, 0);
    
    console.log('Extras price calculation:', {
        extras: window.currentSelections.extras,
        total
    });
    
    return total;
}

// Add to cart function
function addToCartWithCustomizations() {
    console.log('addToCartWithCustomizations called');
    
    if (!currentItem) {
        alert('Cannot add item: Item not found');
        return;
    }
    
    // Get special instructions
    const specialInstructionsEl = document.getElementById('specialInstructions');
    if (specialInstructionsEl && window.currentSelections) {
        window.currentSelections.specialInstructions = specialInstructionsEl.value;
    }
    
    // Calculate final price
    const isDessert = currentItem.category.toLowerCase() === 'dessert';
    let sizePrice = 0;
    
    if (isDessert) {
        const dessertSizes = { 'regular': 0, 'large': 1.50 };
        sizePrice = dessertSizes[window.currentSelections.size] || 0;
    } else {
        const drinkSizes = { small: 0, medium: 0.5, large: 1.0 };
        sizePrice = drinkSizes[window.currentSelections.size] || 0;
    }
    
    const extrasPrice = calculateExtrasPrice();
    const quantity = window.currentSelections?.quantity || 1;
    const finalPrice = (parseFloat(currentItem.price) + sizePrice + extrasPrice) * quantity;
    
    // Create cart item
    const cartItem = {
        ...currentItem,
        id: Date.now(), // Unique ID for cart
        originalId: currentItem.id,
        quantity: quantity,
        customizations: window.currentSelections ? { ...window.currentSelections } : {},
        finalPrice: finalPrice
    };
    
    console.log('Adding to cart:', cartItem);
    
    // Use the addToCart function from main.js
    if (typeof window.addToCart === 'function') {
        window.addToCart(cartItem);
        
        // Show notification
        if (typeof showNotification === 'function') {
            showNotification(`${currentItem.name} added to cart!`, 'success');
        } else {
            alert(`${currentItem.name} added to cart!`);
        }
        
        // Redirect back to menu
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 1500);
    } else {
        console.error('addToCart function not found in main.js');
        alert('Error: Shopping cart not available. Please try again.');
    }
}

// Error handling
function showError(message) {
    const container = document.getElementById('detailsContainer');
    if (container) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-exclamation-triangle display-1 text-danger"></i>
                <h3 class="mt-3">${message}</h3>
                <a href="menu.html" class="btn btn-brown mt-3">
                    <i class="bi bi-arrow-left me-2"></i>Back to Menu
                </a>
            </div>
        `;
    }
}

// Make functions available globally
window.selectSize = selectSize;
window.selectSweetness = selectSweetness;
window.selectTemperature = selectTemperature;
window.toggleExtra = toggleExtra;
window.changeQuantity = changeQuantity;
window.addToCartWithCustomizations = addToCartWithCustomizations;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Details page loaded, starting initialization...');
    
    // Check if items are loaded
    if (!window.items) {
        console.error('FATAL: window.items not loaded from main.js');
        showError('Failed to load menu data. Please refresh or go back to menu.');
        return;
    }
    
    // Load item details
    loadItemDetails();
});