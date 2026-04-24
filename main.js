document.addEventListener('DOMContentLoaded', () => {

    const products = [
        { id: 1, name: "Смартфон Pro", price: 55000, rating: 4.8, description: "Мощный процессор и отличная камера.", image: "https://picsum.photos/id/1/300/200" },
        { id: 2, name: "Ноутбук Air", price: 95000, rating: 5.0, description: "Легкий корпус, работа до 18 часов.", image: "https://picsum.photos/id/2/300/200" },
        { id: 3, name: "Наушники Bass", price: 12000, rating: 4.5, description: "Чистый звук и глубокий бас.", image: "https://picsum.photos/id/3/300/200" },
        { id: 4, name: "Часы Smart V2", price: 8000, rating: 4.2, description: "Следите за здоровьем в реальном времени.", image: "https://picsum.photos/id/4/300/200" },
        { id: 5, name: "Планшет Ultra", price: 42000, rating: 4.7, description: "Экран 120Гц для идеальной картинки.", image: "https://picsum.photos/id/5/300/200" },
        { id: 6, name: "Игровая приставка", price: 48000, rating: 4.9, description: "Лучшие игры в 4К разрешении.", image: "https://picsum.photos/id/6/300/200" },
        { id: 7, name: "Клавиатура RGB", price: 4500, rating: 4.6, description: "Механика с настраиваемой подсветкой.", image: "https://picsum.photos/id/7/300/200" },
        { id: 8, name: "Мышь Gaming", price: 3000, rating: 4.4, description: "Высокая точность для киберспорта.", image: "https://picsum.photos/id/8/300/200" },
        { id: 9, name: "Монитор 27'", price: 22000, rating: 4.8, description: "IPS матрица и тонкие рамки.", image: "https://picsum.photos/id/9/300/200" },
        { id: 10, name: "Колонки Hi-Fi", price: 15000, rating: 4.3, description: "Стереозвук для вашего дома.", image: "https://picsum.photos/id/10/300/200" }
    ];

  
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

   
    const productList = document.getElementById('product-list');
    const cartList = document.getElementById('cart-list');
    const cartCountHeader = document.getElementById('cart-count');
    const totalCountDisplay = document.getElementById('total-count');
    const totalPriceDisplay = document.getElementById('total-price');
    const pageHome = document.getElementById('page-home');
    const pageCart = document.getElementById('page-cart');
    const btnHome = document.getElementById('btn-home');
    const btnCart = document.getElementById('btn-cart');
    const btnBuy = document.getElementById('buy-button');

  
    function renderProducts() {
        if (!productList) return;
        productList.innerHTML = '';
        products.forEach(product => {
            const isInCart = cart.some(item => item.id === product.id);
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="card-content">
                    <h3>${product.name}</h3>
                    <p class="desc">${product.description}</p>
                    <p class="rating">⭐ ${product.rating}</p>
                    <p class="price">${product.price} сом</p>
                </div>
                <button class="btn-toggle ${isInCart ? 'btn-remove' : 'btn-add'}" data-id="${product.id}">
                    ${isInCart ? 'Убрать из корзины' : 'В корзину'}
                </button>
            `;
            productList.appendChild(card);
        });
        updateCartStats();
    }

    function renderCart() {
        if (!cartList) return;
        cartList.innerHTML = '';
        if (cart.length === 0) {
            cartList.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Корзина пуста</p>';
        }
        cart.forEach(product => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="card-content">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price} сом</p>
                </div>
                <button class="btn-toggle btn-remove" data-id="${product.id}">Удалить</button>
            `;
            cartList.appendChild(card);
        });
        updateCartStats();
    }

    function toggleCart(id) {
        const index = cart.findIndex(item => item.id === id);
        if (index === -1) {
            const product = products.find(p => p.id === id);
            cart.push(product);
        } else {
            cart.splice(index, 1);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        renderProducts();
        renderCart();
    }

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-toggle')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            toggleCart(productId);
        }
    });

    function updateCartStats() {
        const sum = cart.reduce((acc, item) => acc + item.price, 0);
        if (cartCountHeader) cartCountHeader.innerText = cart.length;
        if (totalCountDisplay) totalCountDisplay.innerText = cart.length;
        if (totalPriceDisplay) totalPriceDisplay.innerText = sum;
    }

    if (btnHome) btnHome.onclick = () => {
        pageHome.style.display = 'block';
        pageCart.style.display = 'none';
    };

    if (btnCart) btnCart.onclick = () => {
        pageHome.style.display = 'none';
        pageCart.style.display = 'block';
        renderCart();
    };

    if (btnBuy) btnBuy.onclick = () => {
        if (cart.length > 0) {
            alert("Успешно куплено");
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            renderProducts();
            renderCart();
        } else {
            alert("Ваша корзина пуста!");
        }
    };

   
    renderProducts();
});