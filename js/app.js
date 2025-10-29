// Variables globales
let products = [];
let cart = [];
let editingProductId = null;
let currentUser = null;

// Elementos del DOM
const productsContainer = document.getElementById('products-container');
const productForm = document.getElementById('product-form');
const productNameInput = document.getElementById('product-name');
const productCategorySelect = document.getElementById('product-category');
const productPriceInput = document.getElementById('product-price');
const productDescriptionInput = document.getElementById('product-description');
const productImageInput = document.getElementById('product-image');
const imagePreview = document.getElementById('image-preview');
const cancelEditBtn = document.getElementById('cancel-edit');
const cartIcon = document.querySelector('.cart-icon');
const cartOverlay = document.querySelector('.cart-overlay');
const closeCartBtn = document.querySelector('.close-cart');
const cartContent = document.querySelector('.cart-content');
const cartTotal = document.querySelector('.cart-total');
const clearCartBtn = document.querySelector('.clear-cart');
const checkoutBtn = document.querySelector('.checkout');
const filterButtons = document.querySelectorAll('.filter-btn');

// Elementos de autenticación
const userIcon = document.getElementById('user-icon');
const authOverlay = document.getElementById('auth-overlay');
const closeAuthBtn = document.getElementById('close-auth');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const showRegisterLink = document.getElementById('show-register');
const showLoginLink = document.getElementById('show-login');
const loginFormContainer = document.getElementById('login-form-container');
const registerFormContainer = document.getElementById('register-form-container');
const userMenu = document.getElementById('user-menu');
const logoutBtn = document.getElementById('logout-btn');
const userNameDisplay = document.getElementById('user-name');
const welcomeUserName = document.getElementById('welcome-user-name');

// Cargar todo al iniciar
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadCart();
    loadUser();
    renderProducts();
    setupEventListeners();
    setupAuthListeners();
    updateCartUI();
    updateUserUI();
    
    // Inicializar carrusel si existe
    if (document.querySelector('.carousel-track')) {
        const carousel = new Carousel();
    }
});

// Carousel functionality - Solo cambio automático
class Carousel {
    constructor() {
        this.carousel = document.querySelector('.carousel-track');
        this.slides = document.querySelectorAll('.carousel-slide');
        this.currentSlide = 0;
        this.slideInterval = null;
        this.autoPlayDelay = 3000; // 3 segundos
        
        this.init();
    }
    
    init() {
        // Solo iniciar el cambio automático
        this.startAutoPlay();
    }
    
    goToSlide(index) {
        // Remove active class from current slide
        this.slides[this.currentSlide].classList.remove('active');
        
        // Update current slide index
        this.currentSlide = (index + this.slides.length) % this.slides.length;
        
        // Add active class to new slide
        this.slides[this.currentSlide].classList.add('active');
    }
    
    nextSlide() {
        this.goToSlide(this.currentSlide + 1);
    }
    
    startAutoPlay() {
        this.slideInterval = setInterval(() => this.nextSlide(), this.autoPlayDelay);
    }
}

// Cargar productos desde el localStorage
function loadProducts() {
    // Siempre cargar productos de ejemplo
    products = [
        {
            id: '1',
            name: 'Pan de Chocolate',
            category: 'panaderia',
            price: 25.50,
            description: 'Delicioso pan relleno de chocolate belga',
            image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
        },
        {
            id: '2',
            name: 'Cupcake de Vainilla',
            category: 'pasteleria',
            price: 35.00,
            description: 'Esponjoso cupcake con frosting de vainilla',
            image: 'https://images.unsplash.com/photo-1576618148400-fb3fa9a46070?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
        },
        {
            id: '3',
            name: 'Galletas de Mantequilla',
            category: 'dulceria',
            price: 15.75,
            description: 'Crujientes galletas de mantequilla con chispas de chocolate',
            image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
        },
        {
            id: '4',
            name: 'Brownie Triple Chocolate',
            category: 'pasteleria',
            price: 28.00,
            description: 'Brownie con chocolate blanco, negro y con leche',
            image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
        },
        {
            id: '5',
            name: 'Croissant de Almendra',
            category: 'panaderia',
            price: 22.00,
            description: 'Croissant francés relleno de crema de almendra',
            image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
        },
        {
            id: '6',
            name: 'Donas Glaseadas',
            category: 'dulceria',
            price: 18.50,
            description: 'Donas suaves con glaseado de colores',
            image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
        }
    ];
    saveProducts();
}

// Guardar productos en el localStorage
function saveProducts() {
    localStorage.setItem('bakeryProducts', JSON.stringify(products));
}

// Cargar carrito desde el localStorage
function loadCart() {
    const savedCart = localStorage.getItem('bakeryCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Guardar carrito en el localStorage
function saveCart() {
    localStorage.setItem('bakeryCart', JSON.stringify(cart));
    updateCartUI();
}

// Configurar event listeners
function setupEventListeners() {
    // Formulario de productos
    productForm.addEventListener('submit', handleProductSubmit);
    
    // Botón de cancelar edición
    cancelEditBtn.addEventListener('click', cancelEdit);
    
    // Selector de imagen
    productImageInput.addEventListener('change', handleImageUpload);
    
    // Carrito
    cartIcon.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    clearCartBtn.addEventListener('click', clearCart);
    checkoutBtn.addEventListener('click', checkout);
    
    // Filtros de productos
    filterButtons.forEach(button => {
        button.addEventListener('click', () => filterProducts(button.dataset.category));
    });
}

// Manejar envío del formulario de productos
function handleProductSubmit(e) {
    e.preventDefault();
    
    const productData = {
        name: productNameInput.value.trim(),
        category: productCategorySelect.value,
        price: parseFloat(productPriceInput.value),
        description: productDescriptionInput.value.trim(),
        image: imagePreview.querySelector('img') ? imagePreview.querySelector('img').src : ''
    };
    
    if (editingProductId) {
        // Actualizar producto existente
        const index = products.findIndex(p => p.id === editingProductId);
        if (index !== -1) {
            products[index] = { ...products[index], ...productData };
        }
        editingProductId = null;
        cancelEditBtn.style.display = 'none';
    } else {
        // Agregar nuevo producto
        const newProduct = {
            ...productData,
            id: Date.now().toString()
        };
        products.unshift(newProduct);
    }
    
    saveProducts();
    renderProducts();
    productForm.reset();
    imagePreview.innerHTML = '';
}

// Manejar carga de imagen
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        imagePreview.innerHTML = `<img src="${e.target.result}" alt="Vista previa">`;
    };
    reader.readAsDataURL(file);
}

// Editar producto
function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    editingProductId = id;
    productNameInput.value = product.name;
    productCategorySelect.value = product.category;
    productPriceInput.value = product.price;
    productDescriptionInput.value = product.description || '';
    
    if (product.image) {
        imagePreview.innerHTML = `<img src="${product.image}" alt="Vista previa">`;
    } else {
        imagePreview.innerHTML = '';
    }
    
    cancelEditBtn.style.display = 'inline-block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Cancelar edición
function cancelEdit() {
    editingProductId = null;
    productForm.reset();
    imagePreview.innerHTML = '';
    cancelEditBtn.style.display = 'none';
}

// Eliminar producto
function deleteProduct(id) {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        products = products.filter(p => p.id !== id);
        saveProducts();
        renderProducts();
    }
}

// Filtrar productos por categoría
function filterProducts(category) {
    // Actualizar botones activos
    filterButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    
    renderProducts(category);
}

<img src="${product.image || 'https://via.placeholder.com/300x200?text=Sin+imagen'}" alt="${product.name}" class="product-image">
function renderProducts(category = 'todos') {
    let filteredProducts = [...products];
    
    // Filtrar por categoría si no es 'todos'
    if (category !== 'todos') {
        filteredProducts = products.filter(p => p.category === category);
    }
    
    // Ordenar por fecha de creación (los más recientes primero)
    filteredProducts.sort((a, b) => {
        // Si no hay ID, asumimos que es un producto nuevo
        if (!a.id || !b.id) return 0;
        return parseInt(b.id) - parseInt(a.id);
    });
    
    // Generar HTML de los productos
    const productsHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.image || '[https://via.placeholder.com/300x200?text=Sin+imagen'](https://via.placeholder.com/300x200?text=Sin+imagen')}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description || 'Sin descripción'}</p>
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <div class="product-actions">
                    <button class="btn-edit" onclick="editProduct('${product.id}')">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="btn-delete" onclick="deleteProduct('${product.id}')">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>
                <button class="btn" onclick="addToCart('${product.id}')" style="width: 100%; margin-top: 10px;">
                    <i class="fas fa-cart-plus"></i> Añadir al carrito
                </button>
            </div>
        </div>
    `).join('');
    
    productsContainer.innerHTML = productsHTML || '<p>No hay productos disponibles en esta categoría.</p>';
}

// Obtener nombre legible de la categoría
function getCategoryName(category) {
    const categories = {
        'panaderia': 'Panadería',
        'dulceria': 'Dulcería',
        'pasteleria': 'Pastelería'
    };
    return categories[category] || category;
}

// Funcionalidad del carrito
function toggleCart() {
    cartOverlay.classList.toggle('active');
    document.body.style.overflow = cartOverlay.classList.contains('active') ? 'hidden' : '';
}

function addToCart(productId) {
    // Verificar si el usuario ha iniciado sesión
    if (!currentUser) {
        showNotification('Debes iniciar sesión para añadir productos al carrito');
        setTimeout(() => {
            openAuthModal();
        }, 1500);
        return;
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    showNotification(`¡${product.name} añadido al carrito!`);
}

function removeFromCart(productId) {
    const index = cart.findIndex(item => item.id === productId);
    if (index !== -1) {
        cart.splice(index, 1);
        saveCart();
    }
}

function updateCartUI() {
    // Actualizar contador del carrito
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(count => {
        count.textContent = totalItems;
    });
    
    // Renderizar items del carrito
    if (cart.length === 0) {
        cartContent.innerHTML = '<p>Tu carrito está vacío</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    let total = 0;
    const cartItemsHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        return `
            <div class="cart-item">
                <img src="${item.image || '[https://via.placeholder.com/80?text=Sin+imagen'](https://via.placeholder.com/80?text=Sin+imagen')}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity} = $${itemTotal.toFixed(2)}</p>
                </div>
                <i class="fas fa-times remove-item" onclick="removeFromCart('${item.id}')"></i>
            </div>
        `;
    }).join('');
    
    cartContent.innerHTML = cartItemsHTML;
    cartTotal.textContent = total.toFixed(2);
}

function clearCart() {
    if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
        cart = [];
        saveCart();
    }
}

function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    // Aquí iría la lógica de pago
    alert('¡Gracias por tu compra! Serás redirigido al proceso de pago.');
    cart = [];
    saveCart();
    toggleCart();
}

// ============ SISTEMA DE AUTENTICACIÓN ============

// Cargar usuario desde localStorage
function loadUser() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
}

// Guardar usuario en localStorage
function saveUser() {
    if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('currentUser');
    }
}

// Configurar event listeners de autenticación
function setupAuthListeners() {
    // Abrir modal de autenticación
    if (userIcon) {
        userIcon.addEventListener('click', openAuthModal);
    }
    
    // Cerrar modal
    if (closeAuthBtn) {
        closeAuthBtn.addEventListener('click', closeAuthModal);
    }
    
    // Cerrar al hacer clic fuera del modal
    if (authOverlay) {
        authOverlay.addEventListener('click', (e) => {
            if (e.target === authOverlay) {
                closeAuthModal();
            }
        });
    }
    
    // Cambiar entre formularios
    if (showRegisterLink) {
        showRegisterLink.addEventListener('click', (e) => {
            e.preventDefault();
            showRegisterForm();
        });
    }
    
    if (showLoginLink) {
        showLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            showLoginForm();
        });
    }
    
    // Formulario de inicio de sesión
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Formulario de registro
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Botón de cerrar sesión
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}

// Abrir modal de autenticación
function openAuthModal() {
    if (currentUser) {
        // Si hay usuario logueado, mostrar menú de usuario
        loginFormContainer.style.display = 'none';
        registerFormContainer.style.display = 'none';
        userMenu.style.display = 'block';
        welcomeUserName.textContent = currentUser.name;
    } else {
        // Si no hay usuario, mostrar formulario de login
        showLoginForm();
    }
    authOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Cerrar modal de autenticación
function closeAuthModal() {
    authOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Mostrar formulario de login
function showLoginForm() {
    loginFormContainer.style.display = 'block';
    registerFormContainer.style.display = 'none';
    userMenu.style.display = 'none';
}

// Mostrar formulario de registro
function showRegisterForm() {
    loginFormContainer.style.display = 'none';
    registerFormContainer.style.display = 'block';
    userMenu.style.display = 'none';
}

// Manejar inicio de sesión
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    // Obtener usuarios registrados
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Buscar usuario
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = {
            name: user.name,
            email: user.email
        };
        saveUser();
        updateUserUI();
        closeAuthModal();
        loginForm.reset();
        showNotification(`¡Bienvenido de nuevo, ${user.name}!`);
    } else {
        alert('Email o contraseña incorrectos');
    }
}

// Manejar registro
function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    
    // Validar contraseñas
    if (password !== confirmPassword) {
        alert('Las contraseñas no coinciden');
        return;
    }
    
    if (password.length < 6) {
        alert('La contraseña debe tener al menos 6 caracteres');
        return;
    }
    
    // Obtener usuarios registrados
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Verificar si el email ya existe
    if (users.some(u => u.email === email)) {
        alert('Este email ya está registrado');
        return;
    }
    
    // Registrar nuevo usuario
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    
    // Iniciar sesión automáticamente
    currentUser = { name, email };
    saveUser();
    updateUserUI();
    closeAuthModal();
    registerForm.reset();
    showNotification(`¡Cuenta creada exitosamente! Bienvenido, ${name}!`);
}

// Manejar cierre de sesión
function handleLogout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        currentUser = null;
        saveUser();
        updateUserUI();
        closeAuthModal();
        showNotification('Sesión cerrada exitosamente');
    }
}

// Actualizar UI del usuario
function updateUserUI() {
    if (currentUser) {
        userNameDisplay.textContent = currentUser.name;
        userNameDisplay.style.display = 'inline';
        userIcon.style.background = 'var(--primary)';
        userIcon.style.color = 'white';
    } else {
        userNameDisplay