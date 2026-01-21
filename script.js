// Cart functionality
let cart = [];

// Load cart from localStorage on page load
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add to cart function
function addToCart(productName, productPrice, productImage) {
    console.log('addToCart called with:', { productName, productPrice, productImage });
    
    const existingProduct = cart.find(item => item.name === productName);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
        console.log('Updated existing product quantity to:', existingProduct.quantity);
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1,
            id: Date.now()
        });
        console.log('Added new product to cart');
    }
    
    console.log('Cart after adding:', cart);
    saveCart();
    showNotification(`${productName} added to cart!`);
    updateCartCount();
}

// Add to favorites function
function addToFavorite(productName) {
    showNotification(`${productName} added to favorites!`);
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

// Update cart count in navbar
function updateCartCount() {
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

// Setup event listeners for add to cart buttons
function setupProductListeners() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    
    addToCartButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const productCard = button.closest('.product-card');
            if (!productCard) {
                console.error('Product card not found');
                return;
            }
            const productName = productCard.querySelector('.product-info h3')?.textContent || 'Product';
            const priceText = productCard.querySelector('.price')?.textContent || '$0.00';
            const productPrice = parseFloat(priceText.replace('$', ''));
            const productImage = productCard.querySelector('.product-image img')?.src || 'image/photo1.jpg';
            
            console.log('Adding to cart:', { productName, productPrice, productImage });
            addToCart(productName, productPrice, productImage);
        });
    });
    
    favoriteButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const productCard = button.closest('.product-card');
            const productName = productCard?.querySelector('.product-info h3')?.textContent || 'Product';
            addToFavorite(productName);
            button.style.color = '#ff6b6b';
        });
    });
}

// Setup category browse buttons
function setupCategoryListeners() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            window.location.href = 'products.html';
        });
    });
}

// Setup CTA button
function setupCTAButton() {
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            window.location.href = 'products.html';
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    setupProductListeners();
    setupCategoryListeners();
    setupCTAButton();
    updateCartCount();
});
