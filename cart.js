// Cart page functionality
// Note: 'cart' variable is already declared in script.js

// Update cart count in navbar
function updateCartCountDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartLink = document.querySelector('.cart-icon a[href="cart.html"]');
    if (cartLink) {
        // Keep the image and add the text
        const img = cartLink.querySelector('img');
        cartLink.innerHTML = '';
        if (img) {
            cartLink.appendChild(img);
        }
        cartLink.innerHTML += ` (${totalItems})`;
    }
}

// Load cart from localStorage
function loadCartOnPage() {
    console.log('loadCartOnPage() called');
    const savedCart = localStorage.getItem('cart');
    console.log('Saved cart from localStorage:', savedCart);
    
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            console.log('Cart parsed successfully:', cart);
        } catch (e) {
            console.error('Error parsing cart:', e);
            cart = [];
        }
    } else {
        console.log('No cart found in localStorage');
        cart = [];
    }
    console.log('Final cart state:', cart);
    updateCartCountDisplay();
}

// Display cart items
function displayCart() {
    console.log('displayCart() called with cart:', cart);
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.querySelector('.cart-content');

    if (!cartItemsContainer) {
        console.error('cartItems container not found');
        return;
    }

    console.log('Cart length:', cart.length);

    if (cart.length === 0) {
        console.log('Cart is empty, showing empty message');
        if (cartContent) cartContent.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        return;
    }

    console.log('Cart has items, displaying them');
    if (cartContent) cartContent.style.display = 'grid';
    if (emptyCart) emptyCart.style.display = 'none';
    cartItemsContainer.innerHTML = '';

    cart.forEach((item, index) => {
        console.log(`Creating item ${index}:`, item);
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <h3>${item.name}</h3>
                <p class="item-price">Price: $${parseFloat(item.price).toFixed(2)}</p>
            </div>
            <div class="item-quantity">
                <button class="qty-btn" onclick="decreaseQuantity(${index})">-</button>
                <input type="number" value="${item.quantity}" readonly class="qty-input">
                <button class="qty-btn" onclick="increaseQuantity(${index})">+</button>
            </div>
            <div class="item-total">
                <p>$${(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
            </div>
            <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    updateCartSummary();
}

// Increase quantity
function increaseQuantity(index) {
    cart[index].quantity += 1;
    saveCart();
    displayCart();
    updateCartCountDisplay();
}

// Decrease quantity
function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        removeItem(index);
        return;
    }
    saveCart();
    displayCart();
    updateCartCountDisplay();
}

// Remove item from cart
function removeItem(index) {
    const itemName = cart[index].name;
    cart.splice(index, 1);
    saveCart();
    displayCart();
    updateCartCountDisplay();
    showNotification(`${itemName} removed from cart`);
}

// Update cart summary
function updateCartSummary() {
    const subtotal = calculateSubtotal();
    const tax = subtotal * 0.10;
    const shipping = subtotal > 100 ? 0 : 10;
    const total = subtotal + tax + shipping;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Calculate subtotal
function calculateSubtotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Checkout button
function setupCheckout() {
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                const total = document.getElementById('total').textContent;
                showNotification(`Proceeding to checkout with ${total}!`);
                setTimeout(() => {
                    // In a real application, this would redirect to a payment processor
                    alert('Thank you for your order! This is a demo, so payment processing is not available.');
                }, 1000);
            }
        });
    }
}

// Initialize cart page
document.addEventListener('DOMContentLoaded', () => {
    console.log('Cart page DOMContentLoaded event fired');
    loadCartOnPage();
    displayCart();
    setupCheckout();
    console.log('Cart page initialization complete');
});

// Also run on window load as a backup
window.addEventListener('load', () => {
    console.log('Cart page window load event fired');
    loadCartOnPage();
    displayCart();
});
