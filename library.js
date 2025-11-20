// ============================================
// Theme Management
// ============================================

const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme or default to light
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ============================================
// View Controls (Grid/List)
// ============================================

const viewBtns = document.querySelectorAll('.view-btn');
const booksGrid = document.getElementById('booksGrid');

viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        viewBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        // Get the view type
        const viewType = btn.getAttribute('data-view');

        // Update grid layout
        if (viewType === 'list') {
            booksGrid.style.gridTemplateColumns = '1fr';
        } else {
            booksGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
        }
    });
});

// ============================================
// Search Functionality
// ============================================

const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', () => {
    // Placeholder for search functionality
    alert('Search functionality would be implemented here');
});

// ============================================
// Book Card Interactions
// ============================================

const bookCards = document.querySelectorAll('.book-card');

bookCards.forEach(card => {
    // Add ripple effect on click
    card.addEventListener('click', (e) => {
        if (e.target.closest('.action-btn')) {
            return; // Don't trigger if clicking action button
        }

        // Could navigate to book details or reader
        console.log('Book card clicked');
    });
});

// ============================================
// Favorite/Star Button Functionality
// ============================================

const starBtns = document.querySelectorAll('.book-actions .action-btn:not(.primary)');

starBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const svg = btn.querySelector('svg path');
        const isFilled = svg.getAttribute('fill') === 'currentColor';

        if (isFilled) {
            svg.setAttribute('fill', 'none');
            btn.style.color = 'var(--text-primary)';
        } else {
            svg.setAttribute('fill', 'currentColor');
            btn.style.color = '#ffd43b';
        }
    });
});

// ============================================
// Continue Reading Button
// ============================================

const continueBtn = document.querySelector('.reading-card .btn-primary');

continueBtn.addEventListener('click', () => {
    window.location.href = 'reader.html';
});

// ============================================
// Smooth Scroll to Sections
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Loading Animation for Book Covers
// ============================================

const bookCovers = document.querySelectorAll('.cover-placeholder');

bookCovers.forEach((cover, index) => {
    // Add staggered animation delay
    cover.style.opacity = '0';
    cover.style.transform = 'scale(0.95)';

    setTimeout(() => {
        cover.style.transition = 'all 0.5s ease';
        cover.style.opacity = '1';
        cover.style.transform = 'scale(1)';
    }, index * 50);
});

// ============================================
// User Profile Menu (Placeholder)
// ============================================

const userProfile = document.querySelector('.user-profile');

userProfile.addEventListener('click', () => {
    alert('User profile menu would open here');
});

// ============================================
// Keyboard Shortcuts
// ============================================

document.addEventListener('keydown', (e) => {
    // Cmd/Ctrl + K for search
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchBtn.click();
    }

    // Cmd/Ctrl + D for dark mode toggle
    if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault();
        themeToggle.click();
    }
});

// ============================================
// Progressive Enhancement - Lazy Loading
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Load high-res images when they come into view
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// Service Worker Registration (for PWA)
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker would be registered here for offline functionality
        console.log('Service worker support detected');
    });
}

console.log('Library page initialized successfully');
