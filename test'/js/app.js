function loadUser() {
    const userJSON = localStorage.getItem('currentUser');
    if (userJSON) {
        const user = JSON.parse(userJSON);
        updateUserDisplay(user);
        document.getElementById('userSection')?.classList.remove('hidden');
    } else {
        updateUserDisplay(null);
    }
}

function updateUserDisplay(user) {
    if (user) {
        const userName = document.getElementById('userName');
        const dropdownName = document.getElementById('dropdownName');
        const dropdownEmail = document.getElementById('dropdownEmail');
        const currentUserName = document.getElementById('currentUserName');
        const currentUserRole = document.getElementById('currentUserRole');
        const currentUserEmail = document.getElementById('currentUserEmail');
        const currentUserStatus = document.getElementById('currentUserStatus');
        
        const displayName = user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : user.role;
        
        if (userName) userName.textContent = displayName;
        if (dropdownName) dropdownName.textContent = displayName;
        if (dropdownEmail) dropdownEmail.textContent = user.email || 'Не указан';
        if (currentUserName) currentUserName.textContent = displayName;
        if (currentUserRole) currentUserRole.textContent = user.role || 'Не указана';
        if (currentUserEmail) currentUserEmail.textContent = user.email || '-';
        if (currentUserStatus) {
            currentUserStatus.innerHTML = '<i class="fas fa-circle text-xs"></i> Активен';
            currentUserStatus.className = 'flex items-center gap-2 text-success font-medium';
        }
    } else {
        const userName = document.getElementById('userName');
        const dropdownName = document.getElementById('dropdownName');
        const dropdownEmail = document.getElementById('dropdownEmail');
        
        if (userName) userName.textContent = 'Гость';
        if (dropdownName) dropdownName.textContent = 'Гость';
        if (dropdownEmail) dropdownEmail.textContent = 'Не авторизован';
    }
}

function loginAs(role) {
    const roles = {
        'client': { role: 'Клиент', email: 'client@borcukha.ru', firstName: 'Иван', lastName: 'Петров' },
        'assistant': { role: 'Помощник администратора', email: 'assistant@borcukha.ru', firstName: 'Мария', lastName: 'Сидорова' },
        'admin': { role: 'Администратор', email: 'admin@borcukha.ru', firstName: 'Алексей', lastName: 'Иванов' }
    };
    
    const userData = roles[role];
    if (userData) {
        localStorage.setItem('currentUser', JSON.stringify(userData));
        loadUser();
        alert(`Вы вошли как ${userData.role}`);
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    loadUser();
    document.getElementById('userSection')?.classList.add('hidden');
    alert('Вы вышли из системы');
}

function loadCartData() {
    updateCartCount();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

function addToCart(productId, productName, productPrice) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${productName} добавлен в корзину!`, 'success');
}


function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-5 right-5 bg-white dark:bg-gray-800 border-l-4 rounded-lg p-4 shadow-2xl z-[9999] max-w-sm animate-slide-in`;
    
    const borderColors = {
        'info': 'border-accent',
        'success': 'border-success',
        'warning': 'border-warning',
        'error': 'border-danger'
    };
    
    notification.classList.add(borderColors[type] || borderColors.info);
    
    notification.innerHTML = `
        <div class="flex items-center gap-2">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span class="text-gray-800 dark:text-gray-100">${message}</span>
        </div>
        <button class="absolute top-2 right-2 bg-transparent border-none text-gray-400 cursor-pointer p-1" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function initializeUI() {
    const profileBtn = document.getElementById('profileBtn');
    const dropdownMenu = document.getElementById('dropdownMenu');
    
    if (profileBtn && dropdownMenu) {
        profileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.classList.toggle('hidden');
        });
        
        document.addEventListener('click', (e) => {
            if (!profileBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.classList.add('hidden');
            }
        });
    }
    
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('hidden');
        });
    }
    
    if (closeMenuBtn && mobileMenu) {
        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    }
}

function initializeEvents() {
    // Обработка кликов по ссылкам в мобильном меню
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        const links = mobileMenu.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadUser();
    loadCartData();
    initializeUI();
    initializeEvents();

    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const productName = this.getAttribute('data-name');
            const productPrice = parseInt(this.getAttribute('data-price'));
            
            addToCart(productId, productName, productPrice);
        });
    });
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slide-in {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .animate-slide-in {
        animation: slide-in 0.3s ease-out;
    }
`;
document.head.appendChild(style);