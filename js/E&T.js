const productsDatabase = {
    'rolex-submariner': {
        id: 'rolex-submariner',
        name: 'Rolex Submariner',
        price: 12500,
        category: 'Rolex',
        image: 'https://via.placeholder.com/250x250/3a3a3a/d4af37?text=Rolex+Submariner'
    },
    'rolex-daytona': {
        id: 'rolex-daytona',
        name: 'Rolex Daytona',
        price: 28000,
        category: 'Rolex',
        image: 'https://via.placeholder.com/250x250/3a3a3a/d4af37?text=Rolex+Daytona'
    },
    'rolex-datejust': {
        id: 'rolex-datejust',
        name: 'Rolex Datejust',
        price: 10500,
        category: 'Rolex',
        image: 'https://via.placeholder.com/250x250/3a3a3a/d4af37?text=Rolex+Datejust'
    },
    'patek-nautilus': {
        id: 'patek-nautilus',
        name: 'Patek Philippe Nautilus',
        price: 45000,
        category: 'Patek Philippe',
        image: 'https://via.placeholder.com/250x250/3a3a3a/d4af37?text=Patek+Nautilus'
    },
    'patek-calatrava': {
        id: 'patek-calatrava',
        name: 'Patek Philippe Calatrava',
        price: 32000,
        category: 'Patek Philippe',
        image: 'https://via.placeholder.com/250x250/3a3a3a/d4af37?text=Patek+Calatrava'
    },
    'patek-aquanaut': {
        id: 'patek-aquanaut',
        name: 'Patek Philippe Aquanaut',
        price: 38000,
        category: 'Patek Philippe',
        image: 'https://via.placeholder.com/250x250/3a3a3a/d4af37?text=Patek+Aquanaut'
    },
    'ap-royal-oak': {
        id: 'ap-royal-oak',
        name: 'Audemars Piguet Royal Oak',
        price: 52000,
        category: 'Audemars Piguet',
        image: 'https://via.placeholder.com/250x250/3a3a3a/d4af37?text=AP+Royal+Oak'
    },
    'ap-offshore': {
        id: 'ap-offshore',
        name: 'AP Royal Oak Offshore',
        price: 48000,
        category: 'Audemars Piguet',
        image: 'https://via.placeholder.com/250x250/3a3a3a/d4af37?text=AP+Offshore'
    },
    'omega-speedmaster': {
        id: 'omega-speedmaster',
        name: 'Omega Speedmaster',
        price: 6500,
        category: 'Omega',
        image: 'https://via.placeholder.com/250x250/3a3a3a/d4af37?text=Omega+Speedmaster'
    }
};
let cart = [];
document.addEventListener('DOMContentLoaded', initializeApp);
function initializeApp() {
    loadCartFromStorage();
    updateCartCount();
    if (document.querySelector('.products-page')) initializeProductsPage();
    if (document.querySelector('.cart-page')) initializeCartPage();
}
// Aqui estan los productos
function initializeProductsPage() {
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.dataset.productId;
            if (productId && productsDatabase[productId]) {
                addToCart(productId);
                showAddedNotification(button);
            }
        });
    });
}
function addToCart(productId) {
    const product = productsDatabase[productId];
    if (!product) return console.error('Producto no encontrado:', productId);
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCartToStorage();
    updateCartCount();
}
// Animación para cuando agregas un producto
function showAddedNotification(button) {
    const originalText = button.textContent;
    button.textContent = '✓ Agregado';
    button.style.backgroundColor = '#4caf50';
    button.disabled = true;
    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '#d4af37';
        button.disabled = false;
    }, 1200);
}
// Lugar del carrito
function initializeCartPage() {
    renderCart();
}
function renderCart() {
    const container = document.querySelector('.cart-items');
    const summary = document.querySelector('.cart-summary');
    if (!container) return;
    container.innerHTML = '';
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Tu carrito está vacío</p>
                <a href="productos.html" class="ver-todo-btn" style="margin-top:30px;">Ver Productos</a>
            </div>`;
        if (summary) summary.style.display = 'none';
        return;
    }
    if (summary) summary.style.display = 'block';
    cart.forEach((item, index) => {
        container.innerHTML += `
            <div class="cart-item" data-index="${index}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>${item.category}</p>
                </div>
                <div class="cart-item-price">$${formatPrice(item.price)}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Eliminar</button>
            </div>`;
    });
    updateCartSummary();
}
function changeQuantity(index, delta) {
    if (!cart[index]) return;
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    saveCartToStorage();
    renderCart();
    updateCartCount();
}
function removeFromCart(index) {
    if (confirm('¿Eliminar este producto del carrito?')) {
        cart.splice(index, 1);
        saveCartToStorage();
        renderCart();
        updateCartCount();
    }
}
function updateCartSummary() {
    const subtotal = calculateSubtotal();
    const tax = subtotal * 0.19;
    const total = subtotal + tax;
    const summary = document.querySelector('.cart-summary');
    if (!summary) return;
    summary.innerHTML = `
        <h2>Resumen del Pedido</h2>
        <div class="summary-row"><span>Subtotal:</span><span>$${formatPrice(subtotal)}</span></div>
        <div class="summary-row"><span>Impuestos (19%):</span><span>$${formatPrice(tax)}</span></div>
        <div class="summary-row summary-total"><span>Total:</span><span>$${formatPrice(total)}</span></div>
        <button class="checkout-btn" onclick="checkout()">Proceder al Pago</button>
    `;
}
function updateCartCount() {
    const countEl = document.getElementById('cart-count');
    const totalEl = document.getElementById('cart-total');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = calculateSubtotal();
    if (countEl) countEl.textContent = totalItems;
    if (totalEl) totalEl.textContent = `$${formatPrice(subtotal)}`;
}
function actualizarContadorCarrito() {
    const countEl = document.getElementById('cart-count');
    const totalEl = document.getElementById('cart-total');
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const totalPrecio = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    if (countEl) countEl.textContent = totalItems;
    if (totalEl) totalEl.textContent = `$${totalPrecio.toLocaleString('es-CO')} COP`;
}
function calculateSubtotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
function formatPrice(price) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(price);
}

function checkout() {
    const total = calculateSubtotal() * 1.19;
    alert(`🛒 ¡Gracias por tu compra!\n\nTotal a pagar: $${formatPrice(total)}\n\n(Tienda de demostración)`);
    cart = [];
    saveCartToStorage();
    updateCartCount();
    renderCart();
}
// Se guarda el carro aunque Cargue la pagina o cambie
function saveCartToStorage() {
    localStorage.setItem('et_cart', JSON.stringify(cart));
}
function loadCartFromStorage() {
    const stored = localStorage.getItem('et_cart');
    if (stored) cart = JSON.parse(stored);
}
// aqui se Limpiar el carrito de golpe
window.addProductToCart = addToCart;
window.clearCart = () => {
    if (confirm('¿Vaciar carrito completo?')) {
        cart = [];
        saveCartToStorage();
        updateCartCount();
        if (document.querySelector('.cart-page')) renderCart();
    }
};
window.getCart = () => cart;
console.log('%c🕰️ Sistema de carrito E&T cargado correctamente', 'color:#d4af37;font-weight:bold;');