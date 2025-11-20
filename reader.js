// ============================================
// Theme Management
// ============================================

const html = document.documentElement;
const savedTheme = localStorage.getItem('readerTheme') || 'light';
html.setAttribute('data-theme', savedTheme);

// ============================================
// Sidebar Controls
// ============================================

const tocBtn = document.getElementById('tocBtn');
const settingsBtn = document.getElementById('settingsBtn');
const bookmarkBtn = document.getElementById('bookmarkBtn');
const tocSidebar = document.getElementById('tocSidebar');
const settingsSidebar = document.getElementById('settingsSidebar');
const closeToc = document.getElementById('closeToc');
const closeSettings = document.getElementById('closeSettings');
const overlay = document.getElementById('overlay');

// Open TOC Sidebar
tocBtn.addEventListener('click', () => {
    tocSidebar.classList.add('active');
    overlay.classList.add('active');
    settingsSidebar.classList.remove('active');
});

// Open Settings Sidebar
settingsBtn.addEventListener('click', () => {
    settingsSidebar.classList.add('active');
    overlay.classList.add('active');
    tocSidebar.classList.remove('active');
});

// Close TOC Sidebar
closeToc.addEventListener('click', () => {
    tocSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

// Close Settings Sidebar
closeSettings.addEventListener('click', () => {
    settingsSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

// Close on Overlay Click
overlay.addEventListener('click', () => {
    tocSidebar.classList.remove('active');
    settingsSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

// ============================================
// Bookmark Functionality
// ============================================

let isBookmarked = false;

bookmarkBtn.addEventListener('click', () => {
    isBookmarked = !isBookmarked;
    const svg = bookmarkBtn.querySelector('svg path');

    if (isBookmarked) {
        svg.setAttribute('fill', 'currentColor');
        bookmarkBtn.style.color = '#ffd43b';
        showToast('Bookmark added');
    } else {
        svg.setAttribute('fill', 'none');
        bookmarkBtn.style.color = '';
        showToast('Bookmark removed');
    }
});

// ============================================
// Font Family Control
// ============================================

const fontBtns = document.querySelectorAll('[data-font]');
const readerContent = document.getElementById('readerContent');

// Load saved font
const savedFont = localStorage.getItem('readerFont') || 'serif';
readerContent.setAttribute('data-font', savedFont);
document.querySelector(`[data-font="${savedFont}"]`)?.classList.add('active');

fontBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        fontBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const font = btn.getAttribute('data-font');
        readerContent.setAttribute('data-font', font);
        localStorage.setItem('readerFont', font);
    });
});

// ============================================
// Font Size Control
// ============================================

const fontSizeSlider = document.getElementById('fontSizeSlider');
const fontSizeValue = document.getElementById('fontSizeValue');
const decreaseFont = document.getElementById('decreaseFont');
const increaseFont = document.getElementById('increaseFont');
const bookText = document.querySelector('.book-text');

// Load saved font size
const savedFontSize = localStorage.getItem('readerFontSize') || '18';
fontSizeSlider.value = savedFontSize;
bookText.style.fontSize = savedFontSize + 'px';
fontSizeValue.textContent = savedFontSize + 'px';

fontSizeSlider.addEventListener('input', (e) => {
    const size = e.target.value;
    bookText.style.fontSize = size + 'px';
    fontSizeValue.textContent = size + 'px';
    localStorage.setItem('readerFontSize', size);
});

decreaseFont.addEventListener('click', () => {
    const currentSize = parseInt(fontSizeSlider.value);
    if (currentSize > parseInt(fontSizeSlider.min)) {
        fontSizeSlider.value = currentSize - 1;
        fontSizeSlider.dispatchEvent(new Event('input'));
    }
});

increaseFont.addEventListener('click', () => {
    const currentSize = parseInt(fontSizeSlider.value);
    if (currentSize < parseInt(fontSizeSlider.max)) {
        fontSizeSlider.value = currentSize + 1;
        fontSizeSlider.dispatchEvent(new Event('input'));
    }
});

// ============================================
// Line Height Control
// ============================================

const lineHeightSlider = document.getElementById('lineHeightSlider');
const lineHeightValue = document.getElementById('lineHeightValue');

// Load saved line height
const savedLineHeight = localStorage.getItem('readerLineHeight') || '1.8';
lineHeightSlider.value = savedLineHeight;
bookText.style.lineHeight = savedLineHeight;
lineHeightValue.textContent = savedLineHeight;

lineHeightSlider.addEventListener('input', (e) => {
    const height = e.target.value;
    bookText.style.lineHeight = height;
    lineHeightValue.textContent = height;
    localStorage.setItem('readerLineHeight', height);
});

// ============================================
// Content Width Control
// ============================================

const widthBtns = document.querySelectorAll('[data-width]');

// Load saved width
const savedWidth = localStorage.getItem('readerWidth') || 'medium';
readerContent.setAttribute('data-width', savedWidth);
document.querySelector(`[data-width="${savedWidth}"]`)?.classList.add('active');

widthBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        widthBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const width = btn.getAttribute('data-width');
        readerContent.setAttribute('data-width', width);
        localStorage.setItem('readerWidth', width);
    });
});

// ============================================
// Theme Control
// ============================================

const themeBtns = document.querySelectorAll('[data-theme]');

themeBtns.forEach(btn => {
    // Set active state based on current theme
    if (btn.getAttribute('data-theme') === savedTheme) {
        btn.classList.add('active');
    }

    btn.addEventListener('click', () => {
        themeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const theme = btn.getAttribute('data-theme');
        html.setAttribute('data-theme', theme);
        localStorage.setItem('readerTheme', theme);
    });
});

// ============================================
// Auto-scroll Control
// ============================================

const scrollSpeedSlider = document.getElementById('scrollSpeedSlider');
const scrollSpeedValue = document.getElementById('scrollSpeedValue');
let autoScrollInterval = null;
let scrollSpeed = 0;

scrollSpeedSlider.addEventListener('input', (e) => {
    scrollSpeed = parseInt(e.target.value);

    // Clear existing interval
    if (autoScrollInterval) {
        clearInterval(autoScrollInterval);
        autoScrollInterval = null;
    }

    // Update display
    if (scrollSpeed === 0) {
        scrollSpeedValue.textContent = 'Off';
    } else {
        scrollSpeedValue.textContent = `Speed ${scrollSpeed}`;

        // Start auto-scroll
        const speeds = [0, 50, 40, 30, 20, 10]; // milliseconds between scrolls
        autoScrollInterval = setInterval(() => {
            window.scrollBy({
                top: 1,
                behavior: 'smooth'
            });
        }, speeds[scrollSpeed]);
    }
});

// ============================================
// Page Navigation
// ============================================

const prevPage = document.getElementById('prevPage');
const nextPage = document.getElementById('nextPage');

prevPage.addEventListener('click', () => {
    showToast('Previous chapter');
    // Navigate to previous chapter
});

nextPage.addEventListener('click', () => {
    showToast('Next chapter');
    // Navigate to next chapter
});

// ============================================
// Reading Progress Tracking
// ============================================

const progressFill = document.getElementById('progressFill');

function updateReadingProgress() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
    progressFill.style.width = Math.min(progress, 100) + '%';

    // Save progress
    localStorage.setItem('readingProgress', progress);
}

window.addEventListener('scroll', updateReadingProgress);
window.addEventListener('resize', updateReadingProgress);

// Load saved progress on page load
const savedProgress = localStorage.getItem('readingProgress');
if (savedProgress) {
    const documentHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const scrollPosition = (parseFloat(savedProgress) / 100) * (documentHeight - windowHeight);

    // Restore scroll position after a short delay to ensure page is loaded
    setTimeout(() => {
        window.scrollTo({
            top: scrollPosition,
            behavior: 'smooth'
        });
    }, 100);
}

// ============================================
// Keyboard Shortcuts
// ============================================

document.addEventListener('keydown', (e) => {
    // ESC to close sidebars
    if (e.key === 'Escape') {
        if (tocSidebar.classList.contains('active') || settingsSidebar.classList.contains('active')) {
            overlay.click();
        }
    }

    // T for Table of Contents
    if (e.key === 't' && !e.ctrlKey && !e.metaKey) {
        tocBtn.click();
    }

    // S for Settings
    if (e.key === 's' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        settingsBtn.click();
    }

    // B for Bookmark
    if (e.key === 'b' && !e.ctrlKey && !e.metaKey) {
        bookmarkBtn.click();
    }

    // Arrow keys for navigation
    if (e.key === 'ArrowLeft') {
        prevPage.click();
    }
    if (e.key === 'ArrowRight') {
        nextPage.click();
    }

    // + and - for font size
    if (e.key === '=' || e.key === '+') {
        e.preventDefault();
        increaseFont.click();
    }
    if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        decreaseFont.click();
    }

    // Number keys for theme switching
    if (e.key === '1') {
        document.querySelector('[data-theme="light"]').click();
    }
    if (e.key === '2') {
        document.querySelector('[data-theme="sepia"]').click();
    }
    if (e.key === '3') {
        document.querySelector('[data-theme="dark"]').click();
    }
});

// ============================================
// Text Selection and Highlighting
// ============================================

let selectedText = '';

document.addEventListener('mouseup', () => {
    const selection = window.getSelection();
    selectedText = selection.toString().trim();

    if (selectedText.length > 0) {
        // Could show a context menu for highlighting, notes, etc.
        console.log('Text selected:', selectedText);
    }
});

// ============================================
// Toast Notifications
// ============================================

function showToast(message, duration = 2000) {
    // Remove existing toasts
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: var(--bg-secondary);
        color: var(--text-primary);
        padding: 0.75rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        font-weight: 500;
        transition: transform 0.3s ease;
        border: 1px solid var(--border-color);
    `;

    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    // Remove after duration
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, duration);
}

// ============================================
// Touch Gestures for Mobile
// ============================================

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 100;

    if (touchEndX < touchStartX - swipeThreshold) {
        // Swipe left - next page
        nextPage.click();
    }

    if (touchEndX > touchStartX + swipeThreshold) {
        // Swipe right - previous page
        prevPage.click();
    }
}

// ============================================
// Table of Contents Navigation
// ============================================

const tocLinks = document.querySelectorAll('.toc-list a');

tocLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Close sidebar
        overlay.click();

        // Smooth scroll to chapter (if exists)
        const target = link.getAttribute('href');
        if (target) {
            // In a real implementation, this would navigate to the chapter
            showToast(`Navigating to ${link.textContent}`);
        }
    });
});

// ============================================
// Reading Statistics
// ============================================

let readingStartTime = Date.now();
let totalReadingTime = parseInt(localStorage.getItem('totalReadingTime') || '0');

// Track reading time
setInterval(() => {
    totalReadingTime += 1;
    localStorage.setItem('totalReadingTime', totalReadingTime);
}, 1000);

// Save reading session
window.addEventListener('beforeunload', () => {
    const sessionTime = Math.floor((Date.now() - readingStartTime) / 1000);
    console.log('Reading session duration:', sessionTime, 'seconds');
});

// ============================================
// Prevent accidental navigation
// ============================================

window.addEventListener('beforeunload', (e) => {
    // Only show prompt if there's significant reading progress
    const scrolled = window.pageYOffset > 100;
    if (scrolled) {
        // Most modern browsers ignore custom messages
        e.preventDefault();
        e.returnValue = '';
    }
});

// ============================================
// Accessibility Enhancements
// ============================================

// Focus management for sidebars
tocBtn.addEventListener('click', () => {
    setTimeout(() => {
        closeToc.focus();
    }, 300);
});

settingsBtn.addEventListener('click', () => {
    setTimeout(() => {
        closeSettings.focus();
    }, 300);
});

// ============================================
// Performance Optimization
// ============================================

// Debounce scroll handler
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = window.requestAnimationFrame(() => {
        updateReadingProgress();
    });
});

// ============================================
// Initialize
// ============================================

console.log('Reader initialized successfully');
console.log('Keyboard shortcuts:');
console.log('- T: Table of Contents');
console.log('- S: Settings');
console.log('- B: Bookmark');
console.log('- Arrow keys: Navigate pages');
console.log('- +/-: Adjust font size');
console.log('- 1/2/3: Switch themes');
console.log('- ESC: Close sidebars');
