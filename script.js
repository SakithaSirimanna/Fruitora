// Global Variables
        let cart = [];
        let products = [];
        let categories = [];

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            // Hide loader after 2 seconds
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 2000);

            // Load data
            loadCategories();
            loadProducts();
            
            // Create floating fruits
            createFloatingFruits();
            
            // Scroll animations
            setupScrollAnimations();
            
            // Navbar scroll effect
            window.addEventListener('scroll', () => {
                const navbar = document.getElementById('navbar');
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });

            // Smooth scroll
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            });
        });

        // Create floating fruits animation
        function createFloatingFruits() {
            const fruits = ['🍎', '🍊', '🍋', '🍇', '🍓', '🍑', '🍒', '🥝', '🍌', '🍉'];
            const container = document.getElementById('floatingFruits');
            
            for (let i = 0; i < 15; i++) {
                const fruit = document.createElement('div');
                fruit.className = 'floating-fruit';
                fruit.textContent = fruits[Math.floor(Math.random() * fruits.length)];
                fruit.style.left = Math.random() * 100 + '%';
                fruit.style.top = Math.random() * 100 + '%';
                fruit.style.animationDelay = Math.random() * 5 + 's';
                fruit.style.animationDuration = (10 + Math.random() * 10) + 's';
                container.appendChild(fruit);
            }
        }

        // Load Categories from API
        async function loadCategories() {
            try {
                const response = await fetch('api/get_categories.php');
                categories = await response.json();
                renderCategories();
                renderFilterTabs();
            } catch (error) {
                console.error('Error loading categories:', error);
                // Fallback categories
                categories = [
                    { id: 1, name: 'Citrus', icon: '🍊', description: 'Oranges, Lemons, Limes' },
                    { id: 2, name: 'Tropical', icon: '🥭', description: 'Mangoes, Pineapples, Papayas' },
                    { id: 3, name: 'Berries', icon: '🍓', description: 'Strawberries, Blueberries, Raspberries' },
                    { id: 4, name: 'Stone Fruits', icon: '🍑', description: 'Peaches, Plums, Cherries' }
                ];
                renderCategories();
                renderFilterTabs();
            }
        }

        // Render Categories
        function renderCategories() {
            const grid = document.getElementById('categoryGrid');
            grid.innerHTML = categories.map(cat => `
                <div class="category-card" onclick="filterProducts('${cat.name.toLowerCase()}')">
                    <span class="category-icon">${cat.icon}</span>
                    <h3>${cat.name}</h3>
                    <p>${cat.description}</p>
                </div>
            `).join('');
        }

        // Render Filter Tabs
        function renderFilterTabs() {
            const tabs = document.getElementById('filterTabs');
            tabs.innerHTML = `
                <button class="filter-btn active" onclick="filterProducts('all')">All Fruits</button>
                ${categories.map(cat => `
                    <button class="filter-btn" onclick="filterProducts('${cat.name.toLowerCase()}')">${cat.name}</button>
                `).join('')}
            `;
        }

        // Load Products from API
        async function loadProducts() {
            try {
                const response = await fetch('api/get_products.php');
                products = await response.json();
                renderProducts(products);
            } catch (error) {
                console.error('Error loading products:', error);
                // Fallback products
                products = [
                    { id: 1, name: 'Fresh Apples', category: 'citrus', price: 165.00, old_price: 170.00, image: '🍎', badge: 'Fresh' },
                    { id: 2, name: 'Sweet Oranges', category: 'citrus', price: 250.00, old_price: 260.00, image: '🍊', badge: 'Popular' },
                    { id: 3, name: 'Ripe Mangoes', category: 'tropical', price: 300.00, old_price: 310.00, image: '🥭', badge: 'New' },
                    { id: 4, name: 'Fresh Strawberries', category: 'berries', price: 6.49, old_price: 8.99, image: '🍓', badge: 'Fresh' },
                    { id: 5, name: 'Juicy Peaches', category: 'stone fruits', price: 4.49, old_price: 5.99, image: '🍑', badge: 'Sale' },
                    { id: 6, name: 'Sweet Bananas', category: 'tropical', price: 2.99, old_price: 3.99, image: '🍌', badge: '' },
                    { id: 7, name: 'Fresh Grapes', category: 'berries', price: 5.49, old_price: 6.99, image: '🍇', badge: 'Fresh' },
                    { id: 8, name: 'Watermelon', category: 'tropical', price: 7.99, old_price: 9.99, image: '🍉', badge: 'Summer' }
                ];
                renderProducts(products);
            }
        }

        // Render Products
        function renderProducts(productsToRender) {
            const grid = document.getElementById('productsGrid');
            grid.innerHTML = productsToRender.map(product => `
                <div class="product-card" data-category="${product.category}">
                    <div class="product-image">
                        ${product.image.startsWith('http') || product.image.startsWith('uploads/') ? 
                            `<img src="${product.image}" alt="${product.name}">` : 
                            `<span style="font-size: 5rem;">${product.image}</span>`
                        }
                        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    </div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-price">
                            Rs.${product.price}
                            ${product.old_price ? `<span>Rs.${product.old_price}</span>` : ''}
                        </div>
                        <button class="add-to-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            `).join('');
        }

        // Filter Products
        function filterProducts(category) {
            // Update active tab
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.textContent.toLowerCase().includes(category) || (category === 'all' && btn.textContent === 'All Fruits')) {
                    btn.classList.add('active');
                }
            });

            // Filter and render
            if (category === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category.toLowerCase() === category);
                renderProducts(filtered);
            }

            // Scroll to products
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        }

        // Add to Cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            updateCart();
            showToast(`${product.name} added to cart!`, 'success');
            
            // Create particle effect
            createParticles(event.target);
        }

        // Update Cart UI
        function updateCart() {
            const cartCount = document.getElementById('cartCount');
            const cartItems = document.getElementById('cartItems');
            const cartFooter = document.getElementById('cartFooter');
            const cartTotal = document.getElementById('cartTotal');

            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            cartCount.textContent = totalItems;

            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-basket"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
                cartFooter.style.display = 'none';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-image">
                            ${item.image.startsWith('http') || item.image.startsWith('uploads/') ? 
                                `<img src="${item.image}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;" alt="${item.name}">` : 
                                `<span>${item.image}</span>`
                            }
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price}</div>
                            <div class="quantity-control">
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                                <span>${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                        </div>
                        <div class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </div>
                    </div>
                `).join('');
                cartFooter.style.display = 'block';
            }

            cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
        }

        // Update Quantity
        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCart();
                }
            }
        }

        // Remove from Cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
            showToast('Item removed from cart', 'success');
        }

        // Toggle Cart Sidebar
        function toggleCart() {
            const sidebar = document.getElementById('cartSidebar');
            sidebar.classList.toggle('open');
        }

        // Open Checkout
        function openCheckout() {
            if (cart.length === 0) {
                showToast('Your cart is empty!', '');
                return;
            }

            const modal = document.getElementById('checkoutModal');
            const summary = document.getElementById('orderSummary');
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            summary.innerHTML = `
                <h4>Order Summary</h4>
                ${cart.map(item => `
                    <div class="order-item">
                        <span>${item.name} x${item.quantity}</span>
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
                <div class="order-total">
                    <span>Total</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
            `;

            modal.classList.add('active');
            toggleCart();
        }

        // Close Checkout
        function closeCheckout() {
            document.getElementById('checkoutModal').classList.remove('active');
        }

        // Process Order
        async function processOrder(event) {
            event.preventDefault();
            
            const orderData = {
                items: cart,
                total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
                customer: {
                    name: event.target.querySelector('input[type="text"]').value,
                    email: event.target.querySelector('input[type="email"]').value,
                    phone: event.target.querySelector('input[type="tel"]').value,
                    address: event.target.querySelector('textarea').value
                }
            };

            try {
                const response = await fetch('api/place_order.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(orderData)
                });

                const result = await response.json();

                if (result.success) {
                    showToast('Order placed successfully! Order #' + result.order_id, 'success');
                    cart = [];
                    updateCart();
                    closeCheckout();
                } else {
                    showToast('Error placing order. Please try again.', '');
                }
            } catch (error) {
                console.error('Error:', error);
                showToast('Order placed successfully! (Demo Mode)', 'success');
                cart = [];
                updateCart();
                closeCheckout();
            }
        }

        // Submit Contact Form
        async function submitContact(event) {
            event.preventDefault();
            
            const formData = new FormData(event.target);
            
            try {
                const response = await fetch('api/contact.php', {
                    method: 'POST',
                    body: formData
                });

                showToast('Message sent successfully!', 'success');
                event.target.reset();
            } catch (error) {
                showToast('Message sent! (Demo Mode)', 'success');
                event.target.reset();
            }
        }

        // Show Toast
        function showToast(message, type) {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            
            toast.className = 'toast' + (type ? ' ' + type : '');
            toastMessage.textContent = message;
            toast.classList.add('show');

            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Create Particles Effect
        function createParticles(element) {
            const rect = element.getBoundingClientRect();
            for (let i = 0; i < 8; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.textContent = '✨';
                particle.style.left = rect.left + rect.width / 2 + 'px';
                particle.style.top = rect.top + 'px';
                particle.style.setProperty('--tx', (Math.random() - 0.5) * 100 + 'px');
                particle.style.setProperty('--ty', (Math.random() - 0.5) * 100 + 'px');
                document.body.appendChild(particle);
                
                setTimeout(() => particle.remove(), 3000);
            }
        }

        // Scroll Animations
        function setupScrollAnimations() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
        }

        // Close modal on outside click
        document.getElementById('checkoutModal').addEventListener('click', function(e) {
            if (e.target === this) closeCheckout();
        });