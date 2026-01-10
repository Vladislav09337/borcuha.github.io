class ThemeManager {
    constructor() {
        this.currentTheme = this.getStoredTheme();
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.updateThemeInfo();
        this.initThemeToggle();
    }

    getStoredTheme() {
        return localStorage.getItem('theme') || 'light';
    }

    applyTheme(theme) {
        const html = document.documentElement;
        
        if (theme === 'dark') {
            html.classList.add('dark');
            html.setAttribute('data-theme', 'dark');
        } else {
            html.classList.remove('dark');
            html.setAttribute('data-theme', 'light');
        }
        
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
        
        this.updateTogglePosition();
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
        this.updateThemeInfo();
    }

    updateTogglePosition() {
        const toggleCircle = document.getElementById('themeToggleCircle');
        const sunIcon = document.querySelector('#themeToggle .fa-sun');
        const moonIcon = document.querySelector('#themeToggle .fa-moon');
        
        if (toggleCircle) {
            if (this.currentTheme === 'dark') {
                toggleCircle.style.left = 'calc(100% - 1.625rem)';
            } else {
                toggleCircle.style.left = '0.125rem';
            }
        }
        
        if (sunIcon && moonIcon) {
            if (this.currentTheme === 'dark') {
                sunIcon.style.opacity = '0.5';
                moonIcon.style.opacity = '1';
            } else {
                sunIcon.style.opacity = '1';
                moonIcon.style.opacity = '0.5';
            }
        }
    }

    updateThemeInfo() {
        const themeText = this.currentTheme === 'light' ? 'Светлая' : 'Тёмная';
        const currentThemeElement = document.getElementById('currentTheme');
        
        if (currentThemeElement) {
            currentThemeElement.textContent = themeText;
        }
    }

    initThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    }
}


document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
});

function toggleTheme() {
    if (window.themeManager) {
        window.themeManager.toggleTheme();
    }
}   