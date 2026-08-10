/**
 * Main Application Entry Point
 * Imports and initializes all modules
 */

// Disable console logs in production
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    const noop = () => {};
    console.log = noop;
    console.info = noop;
    console.debug = noop;
    console.warn = noop;
}

// Import utilities
import {
    isTouchDevice,
    createRipple
} from './modules/utils.js';

/**
 * Initialize smooth scrolling with Lenis
 */
function initSmoothScroll() {
    // Using native browser scrolling for optimal performance and mobile compatibility
    console.log('ℹ️ Using native browser scrolling');
}

/**
 * Add touch device class
 */
function initTouchDevice() {
    if (isTouchDevice) {
        document.documentElement.classList.add('touch-device');
        console.log('✅ Touch device detected');
    }
}

/**
 * Initialize ripple effects on buttons
 */
function initRippleEffects() {
    const rippleButtons = document.querySelectorAll('.ripple-btn, .cta-button, .theme-btn');
    rippleButtons.forEach(button => {
        button.addEventListener('click', createRipple);
    });
    console.log(`✅ Ripple effects initialized on ${rippleButtons.length} buttons`);
}

/**
 * Helper to dynamically load and initialize a JS module
 */
async function loadModule(path, initFnName, moduleName) {
    try {
        const mod = await import(path);
        mod?.[initFnName]?.();
    } catch (error) {
        console.warn(`${moduleName} module not loaded:`, error);
    }
}

/**
 * Main initialization function
 */
async function initApp() {
    console.log('🚀 Initializing modular app...');

    // Initialize core features
    initTouchDevice();
    initSmoothScroll();
    initRippleEffects();

    // Initialize critical modules
    await loadModule('./modules/theme.js', 'initTheme', 'Theme');
    await loadModule('./modules/sidebar.js', 'initSidebar', 'Sidebar');
    await loadModule('./modules/search.js', 'initSearch', 'Search');
    await loadModule('./modules/settings.js', 'initSettings', 'Settings');
    await loadModule('./modules/navigation.js', 'initNavigation', 'Navigation');
    await loadModule('./modules/features.js', 'initFeatures', 'Features');
    await loadModule('./modules/security.js', 'initSecurity', 'Security');

    // Initialize lazy loading & interactive element handlers
    setupLazyLoading();

    console.log('✅ Modular app initialized - ALL MODULES LOADED');
}

/**
 * Setup lazy loading for non-critical features
 */
function setupLazyLoading() {
    // Load search on first search interaction
    const searchButtons = document.querySelectorAll('.mobile-search-icon, .desktop-search');
    searchButtons.forEach(button => {
        button.addEventListener('click', () => {
            loadModule('./modules/search.js', 'initSearch', 'Search');
        }, { once: true });
    });

    // Load settings on first settings interaction
    const settingsButtons = document.querySelectorAll('#openSettingsBtn, #desktopSettingsBtn');
    settingsButtons.forEach(button => {
        button.addEventListener('click', () => {
            loadModule('./modules/settings.js', 'initSettings', 'Settings');
        }, { once: true });
    });

    // Education concept switcher logic
    const eduSection = document.getElementById('education');
    const conceptBtns = document.querySelectorAll('.edu-concept-btn');
    conceptBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const concept = btn.dataset.concept;
            conceptBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (eduSection && concept) {
                eduSection.dataset.eduConcept = concept;
            }
        });
    });
}

// Initialize application (ES Module top-level await)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initApp();
    });
} else {
    await initApp();
}

// Export for potential external use
export { initApp, initSmoothScroll, initTouchDevice };

