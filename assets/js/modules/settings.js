/**
 * Settings Module
 * Handles settings panel, night light, notifications, and preferences
 * Extracted from script.js lines 396-782
 */

// Import utilities
import { showNotification } from './utils.js';

// DOM Elements
const settingsPanel = document.getElementById('settingsPanel');
const settingsOverlay = document.getElementById('settingsOverlay');
const openSettingsBtn = document.getElementById('openSettingsBtn');
const desktopSettingsBtn = document.getElementById('desktopSettingsBtn');
const settingsCloseBtn = document.getElementById('settingsCloseBtn');
const themeBtns = document.querySelectorAll('.theme-btn');

// Night Light Elements
const nightLightToggle = document.getElementById('nightLightToggle');
const mobileNightLightBtn = document.getElementById('mobileNightLightBtn');
const nightLightIntensitySlider = document.getElementById('nightLightIntensitySlider');
const nightLightIntensityContainer = document.getElementById('nightLightIntensityContainer');

// Notification Elements
let pushToggle = null;

/**
 * Toggle settings panel
 */
export function toggleSettings(e) {
    if (settingsPanel?.classList.contains('active')) {
        console.log('Closing settings...');
        closeSettings();
    } else {
        console.log('Opening settings...');
        openSettings(e);
        if (typeof updateInstallButton === 'function') updateInstallButton();
    }
}

/**
 * Open settings panel
 */
export function openSettings(e) {
    console.log('openSettings() called');

    if (!settingsPanel) {
        console.error('Settings panel not found!');
        return;
    }

    localStorage.setItem('settingsPanelOpen', 'true');

    // Close sidebar if open
    const sidebarMenu = document.getElementById('sidebarMenu');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const isSidebarOpen = sidebarMenu?.classList.contains('active');
    const isMobile = window.innerWidth < 768;

    if (isSidebarOpen) {
        if (sidebarOverlay) sidebarOverlay.click();

        setTimeout(() => {
            settingsPanel.classList.add('active');
            settingsOverlay.classList.add('active');
            if (isMobile) {
                document.body.classList.add('no-scroll');
                document.documentElement.classList.add('no-scroll');
            }
        }, 300);
    } else {
        settingsPanel.classList.add('active');
        settingsOverlay.classList.add('active');
        if (isMobile) {
            document.body.classList.add('no-scroll');
            document.documentElement.classList.add('no-scroll');
        }
    }

    // Update active theme button
    const currentTheme = localStorage.getItem('theme') || 'system';
    if (typeof window.updateActiveThemeBtn === 'function') {
        window.updateActiveThemeBtn(currentTheme);
    }
}

/**
 * Close settings panel
 */
export function closeSettings() {
    if (!settingsPanel) return;
    localStorage.setItem('settingsPanelOpen', 'false');
    settingsPanel.classList.remove('active');
    settingsOverlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
    document.documentElement.classList.remove('no-scroll');
}

/**
 * Update night light intensity
 */
function updateNightLightIntensity(intensity) {
    const overlay = document.getElementById('night-light-overlay');
    if (overlay) {
        // Increased intensity range (20% to 75%) and warmer color
        const opacity = 0.2 + (intensity / 100) * 0.55;
        overlay.style.backgroundColor = `rgba(255, 140, 0, ${opacity})`;
    }
}

/**
 * Update mobile night light button state
 */
function updateMobileNightLightBtn() {
    if (!mobileNightLightBtn) return;
    const isEnabled = localStorage.getItem('nightLight') === 'true';
    if (isEnabled) {
        mobileNightLightBtn.classList.add('active');
    } else {
        mobileNightLightBtn.classList.remove('active');
    }
    mobileNightLightBtn.classList.remove('disabled');
}

/**
 * Toggle night light
 */
export function toggleNightLight() {
    const wasEnabled = localStorage.getItem('nightLight') === 'true';
    const isEnabled = !wasEnabled;

    localStorage.setItem('nightLight', isEnabled.toString());

    // Update toggle switch UI
    if (nightLightToggle) {
        if (isEnabled) nightLightToggle.classList.add('active');
        else nightLightToggle.classList.remove('active');
    }

    // Update overlay
    let overlay = document.getElementById('night-light-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'night-light-overlay';
        document.body.appendChild(overlay);
    }

    if (isEnabled) {
        overlay.classList.add('active');
        if (nightLightIntensityContainer) nightLightIntensityContainer.classList.add('active');
        if (nightLightIntensitySlider) {
            updateNightLightIntensity(nightLightIntensitySlider.value);
        }
    } else {
        overlay.classList.remove('active');
        if (nightLightIntensityContainer) nightLightIntensityContainer.classList.remove('active');
    }

    updateMobileNightLightBtn();
    showNotification(isEnabled ? 'Night light turned ON' : 'Night light turned OFF');
}

/**
 * Helper to restore saved night light state and overlay
 */
function restoreNightLightState() {
    if (!nightLightToggle) return;
    nightLightToggle.addEventListener('click', toggleNightLight);
    const savedState = localStorage.getItem('nightLight');
    if (savedState !== 'true') return;

    nightLightToggle.classList.add('active');

    // Re-create overlay if missing (fixes reload persistence)
    let overlay = document.getElementById('night-light-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'night-light-overlay';
        document.body.appendChild(overlay);
    }
    overlay.classList.add('active');

    // Sync other UI elements
    if (mobileNightLightBtn) {
        mobileNightLightBtn.classList.add('active');
    }
    if (nightLightIntensityContainer) {
        nightLightIntensityContainer.classList.add('active');
    }

    updateNightLightIntensity(Number.parseInt(localStorage.getItem('nightLightIntensity') || '50', 10));
}

/**
 * Helper to setup night light intensity slider controls
 */
function setupNightLightSlider() {
    if (!nightLightIntensitySlider) return;

    const valuePercentSpan = document.getElementById('sliderValuePercent');
    const sliderLeftIcon = document.getElementById('sliderLeftIcon');

    // Function to update slider fill background (No-Thumb Progress Track)
    const updateSliderVisuals = () => {
        const min = nightLightIntensitySlider.min ? Number.parseInt(nightLightIntensitySlider.min, 10) : 0;
        const max = nightLightIntensitySlider.max ? Number.parseInt(nightLightIntensitySlider.max, 10) : 100;
        const val = nightLightIntensitySlider.value;
        const percentage = ((val - min) / (max - min)) * 100;

        // Update percentage text
        if (valuePercentSpan) {
            valuePercentSpan.textContent = `${val}%`;
        }

        // Samsung style background: dynamic orange fill (light to strong) on left, semi-transparent white on right
        const activeColor = `hsl(35, ${70 + (percentage * 0.3)}%, ${85 - (percentage * 0.35)}%)`;
        const trackColor = 'rgba(255, 255, 255, 0.08)';
        nightLightIntensitySlider.style.background = `linear-gradient(to right, ${activeColor} 0%, ${activeColor} ${percentage}%, ${trackColor} ${percentage}%, ${trackColor} 100%)`;

        // Dynamic color inversion for maximum accessibility/contrast
        if (sliderLeftIcon) {
            sliderLeftIcon.style.color = percentage > 13 ? '#1a1a1e' : 'rgba(255, 255, 255, 0.6)';
        }

        if (valuePercentSpan) {
            valuePercentSpan.style.color = percentage > 86 ? '#1a1a1e' : 'rgba(255, 255, 255, 0.8)';
        }
    };

    nightLightIntensitySlider.addEventListener('input', function () {
        const intensity = Number.parseInt(this.value, 10);
        updateNightLightIntensity(intensity);
        localStorage.setItem('nightLightIntensity', intensity.toString());
        updateSliderVisuals();
    });

    const savedIntensity = localStorage.getItem('nightLightIntensity');
    nightLightIntensitySlider.value = savedIntensity || 50;

    // Initialize visuals
    updateSliderVisuals();
}

/**
 * Initialize night light feature
 */
function initNightLight() {
    restoreNightLightState();
    setupNightLightSlider();

    if (mobileNightLightBtn) {
        mobileNightLightBtn.addEventListener('click', toggleNightLight);
    }

    updateMobileNightLightBtn();
}

/**
 * Initialize notification toggles
 */
function initNotifications() {
    console.log('Initializing notifications...');
    pushToggle = document.getElementById('pushToggle');
    console.log('pushToggle:', pushToggle);

    if (pushToggle) {
        console.log('✅ Push toggle found, adding event listener');
        pushToggle.addEventListener('click', function () {
            console.log('Push toggle clicked!');
            const isEnabled = !pushToggle.classList.contains('active');
            if (isEnabled) pushToggle.classList.add('active');
            else pushToggle.classList.remove('active');
            localStorage.setItem('pushEnabled', isEnabled.toString());
            showNotification(isEnabled ? 'Push notifications enabled' : 'Push notifications disabled');
        });
        const savedPush = localStorage.getItem('pushEnabled');
        if (savedPush === 'true' || savedPush === null) {
            pushToggle.classList.add('active');
            localStorage.setItem('pushEnabled', 'true');
        }
    } else {
        console.debug('Push toggle not present on this page');
    }
}

/**
 * Initialize swipe to close for settings panel
 * Allows swiping down on the header OR the body (when scrolled to top)
 */
function initSwipeToClose() {
    if (!settingsPanel) return;

    let startY = 0;
    let currentY = 0;
    let startTime = 0;
    let isDragging = false;
    let isClosing = false; // Prevent double close cycle

    // Track content scroll for conditional swipe
    const settingsContent = settingsPanel.querySelector('.settings-content');

    // Helper to apply transform
    const setTranslateY = (y) => {
        settingsPanel.style.transform = `translateY(${Math.max(0, y)}px)`;
    };

    const handleTouchStart = (e) => {
        // Prevent new swipe if already closing
        if (isClosing) return;

        // Ignore drag gestures starting on interactive UI controls (buttons, inputs, switches, labels)
        const isInteractive = e.target.closest('button, input, select, label, .theme-toggle, .toggle-switch, .slider-thumb');
        if (isInteractive) return;

        const isHeader = e.target.closest('.settings-header');

        // If touching content, only allow drag start if we are at the top
        if (!isHeader) {
            if (settingsContent && settingsContent.scrollTop > 0) {
                return; // Content is scrolled down, let user scroll up naturally
            }
        }

        // Disable sidebar swipe when settings panel is being swiped
        const sidebarMenu = document.getElementById('sidebarMenu');
        if (sidebarMenu) {
            sidebarMenu.style.pointerEvents = 'none';
        }

        startY = e.touches[0].clientY;
        startTime = Date.now();
        isDragging = true;

        // Disable transition for direct following
        settingsPanel.style.transition = 'none';
    };

    const handleTouchMove = (e) => {
        if (!isDragging) return;

        currentY = e.touches[0].clientY;
        const deltaY = currentY - startY;

        // If swiping UP (negative delta), we cancel drag to allow native scroll
        if (deltaY < 0) {
            isDragging = false;
            settingsPanel.style.transform = '';
            return;
        }

        // If swiping DOWN, apply smooth 1:1 transform + fade overlay
        if (deltaY > 0) {
            if (e.cancelable) e.preventDefault();
            setTranslateY(deltaY);

            // Sync overlay opacity smoothly with swipe down
            const settingsOverlay = document.getElementById('settingsOverlay');
            if (settingsOverlay) {
                const opacityProgress = Math.max(0, 1 - (deltaY / (settingsPanel.offsetHeight || 400)));
                settingsOverlay.style.opacity = opacityProgress.toFixed(2);
            }
        }
    };

    const handleTouchEnd = (e) => {
        if (!isDragging) return;
        isDragging = false;

        // Re-enable sidebar pointer events
        const sidebarMenu = document.getElementById('sidebarMenu');
        if (sidebarMenu) {
            sidebarMenu.style.pointerEvents = '';
        }

        const deltaY = currentY - startY;
        const deltaTime = Date.now() - startTime;
        const velocity = Math.abs(deltaY / (deltaTime || 1));
        const settingsOverlay = document.getElementById('settingsOverlay');

        // Smooth physics-based spring curve for close / bounce-back
        settingsPanel.style.transition = 'transform 0.28s cubic-bezier(0.32, 0.72, 0, 1)';
        if (settingsOverlay) {
            settingsOverlay.style.transition = 'opacity 0.28s ease';
        }

        // Smoother close thresholds: 60px distance OR fast downward flick (>0.3 px/ms)
        if (deltaY > 60 || (deltaY > 30 && velocity > 0.3)) {
            isClosing = true;

            // Animate fully down offscreen
            setTranslateY(settingsPanel.offsetHeight || 500);
            if (settingsOverlay) {
                settingsOverlay.style.opacity = '0';
            }

            setTimeout(() => {
                closeSettings();
                settingsPanel.style.transform = '';
                settingsPanel.style.transition = '';
                if (settingsOverlay) {
                    settingsOverlay.style.opacity = '';
                    settingsOverlay.style.transition = '';
                }
                setTimeout(() => {
                    isClosing = false;
                }, 50);
            }, 280);
        } else {
            // Revert (smooth spring bounce back up)
            setTranslateY(0);
            if (settingsOverlay) {
                settingsOverlay.style.opacity = '1';
            }
            setTimeout(() => {
                settingsPanel.style.transform = '';
                settingsPanel.style.transition = '';
                if (settingsOverlay) {
                    settingsOverlay.style.opacity = '';
                    settingsOverlay.style.transition = '';
                }
            }, 280);
        }
    };

    // Attach to settingsPanel to cover whole area
    settingsPanel.addEventListener('touchstart', handleTouchStart, { passive: true });
    // Passive: false for touchmove to allow preventing native scroll/refresh
    settingsPanel.addEventListener('touchmove', handleTouchMove, { passive: false });
    settingsPanel.addEventListener('touchend', handleTouchEnd);
}

/**
 * Initialize settings panel
 */
let isSettingsInitialized = false;

export function initSettings() {
    if (isSettingsInitialized) {
        console.log('⚠️ Settings module already initialized, skipping...');
        return;
    }
    isSettingsInitialized = true;

    console.log('✅ Settings module initialized');

    // Expose globally for compatibility
    window.openSettings = openSettings;
    window.closeSettings = closeSettings;
    window.toggleSettings = toggleSettings;
    window.handleMobileNightLight = toggleNightLight;
    window.handleNightLightToggle = toggleNightLight;

    // Settings panel event listeners
    if (openSettingsBtn) {
        openSettingsBtn.addEventListener('click', function (e) {
            openSettings(e);
        });
    }

    if (desktopSettingsBtn) {
        desktopSettingsBtn.addEventListener('click', function (e) {
            toggleSettings(e);
        });
    }

    if (settingsCloseBtn) {
        settingsCloseBtn.addEventListener('click', closeSettings);
    }

    if (settingsOverlay) {
        settingsOverlay.addEventListener('click', closeSettings);
    }

    // Initialize night light
    initNightLight();

    // Initialize notifications
    initNotifications();

    // Initialize swipe to close
    initSwipeToClose();

    // Close settings panel on Escape key press
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' || e.key === 'Esc') {
            if (settingsPanel?.classList.contains('active')) {
                closeSettings();
            }
        }
    });

    // Close settings panel when clicking outside on desktop (≥900px)
    document.addEventListener('click', function (e) {
        // Only on desktop screens
        if (window.innerWidth < 900) return;

        // Check if settings panel is open
        if (!settingsPanel?.classList.contains('active')) return;

        // Check if click is outside the settings panel and not on the settings button
        const isClickInsidePanel = settingsPanel.contains(e.target);
        const isClickOnButton = desktopSettingsBtn?.contains(e.target);

        if (!isClickInsidePanel && !isClickOnButton) {
            closeSettings();
        }
    });

    // Restore settings panel open state on page reload/hot-reload
    const isSettingsOpen = localStorage.getItem('settingsPanelOpen') === 'true';
    if (isSettingsOpen && settingsPanel) {
        settingsPanel.classList.add('active');
        if (settingsOverlay) settingsOverlay.classList.add('active');
        document.body.classList.add('no-scroll');
        document.documentElement.classList.add('no-scroll');

        // Update active theme button
        const currentTheme = localStorage.getItem('theme') || 'system';
        if (typeof window.updateActiveThemeBtn === 'function') {
            window.updateActiveThemeBtn(currentTheme);
        }
    }

    console.log('✅ Settings panel ready');
}

/**
 * Check for updates and apply them
 * Called by the 7-click Easter egg in version info
 */
export function checkForUpdates() {
    performUpdateCheck();
}

function performUpdateCheck() {
    console.log('🔄 Checking for updates...');

    showNotification('Checking for updates...');

    // Check if service worker is available
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        // Send message to service worker to check for updates
        navigator.serviceWorker.controller.postMessage({
            type: 'CHECK_FOR_UPDATES'
        });

        // Listen for response
        navigator.serviceWorker.addEventListener('message', function handleUpdateMessage(event) {
            if (event.data?.type === 'UPDATE_AVAILABLE') {
                showNotification('Update found! Applying...');

                // Wait a moment then reload to apply update
                setTimeout(() => {
                    window.location.reload();
                }, 1000);

                // Remove listener after handling
                navigator.serviceWorker.removeEventListener('message', handleUpdateMessage);
            } else if (event.data?.type === 'NO_UPDATE') {
                showNotification('You are on the latest version!');
                navigator.serviceWorker.removeEventListener('message', handleUpdateMessage);
            }
        });

        // Fallback: If no response in 3 seconds, try manual update check
        setTimeout(() => {
            if (navigator.serviceWorker.controller) {
                navigator.serviceWorker.getRegistration().then(registration => {
                    if (registration) {
                        registration.update().then(() => {
                            console.log('✅ Manual update check completed');
                            showNotification('Update check complete');
                        });
                    }
                });
            }
        }, 3000);
    } else {
        // No service worker, just reload
        showNotification('Refreshing page...');
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
}

// Make globally available
window.checkForUpdates = checkForUpdates;

// Export for use in other modules
export { updateNightLightIntensity, updateMobileNightLightBtn };

