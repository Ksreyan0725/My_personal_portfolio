/**
 * Sidebar Module
 * Mobile sidebar with swipe gesture support
 * Extracted from script.js lines 820-1231
 */

/**
 * MobileSidebarSwipe - Gesture-based sidebar swipe handler
 *
 * Features:
 * - Swipe gesture detection for sidebar menu
 * - Physics-based easing for natural motion
 * - Mobile-only (max-width: 768px)
 * - Configurable options for sensitivity
 */
class MobileSidebarSwipe {
    constructor(options = {}) {
        // Configuration with defaults
        this.config = {
            swipeThreshold: 30,
            velocityThreshold: 0.3,
            glowColor: options.glowColor || '#0ea5e9',
            maxGlowIntensity: options.maxGlowIntensity || 0.6,
            transitionDuration: 280,
            indicatorFadeDuration: 200,
            easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
            easeInOutCubic: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
            mobileMaxWidth: 768,
            ...options
        };

        // DOM elements
        this.sidebar = document.getElementById('sidebarMenu');
        this.overlay = document.getElementById('sidebarOverlay');
        this.menuIcon = document.getElementById('menuIcon');
        this.closeBtn = document.getElementById('sidebarClose');
        this.sidebarLogo = document.querySelector('.sidebar-logo');
        this.pageWrapper = document.getElementById('pageWrapper');
        this.navbar = document.getElementById('navbar');
        this.noticeBanner = document.querySelector('.notice-banner');

        // State
        this.isOpen = false;
        this.isSwiping = false;
        this.startX = 0;
        this.startY = 0;
        this.currentX = 0;
        this.currentY = 0;
        this.lastX = 0;
        this.lastTime = 0;
        this.velocity = 0;
        this.sidebarWidth = 260;

        this.isMobile = () => window.innerWidth <= this.config.mobileMaxWidth;
        this.init();
    }

    init() {
        if (!this.sidebar || !this.overlay) {
            console.warn('[MobileSidebarSwipe] Sidebar elements not found');
            return;
        }

        this.updateSidebarWidth();
        this.bindEvents();
        window.addEventListener('resize', () => this.handleResize());
    }

    bindEvents() {
        // Touch swipe enabled - using passive listeners for better scroll compatibility
        document.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
        document.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: true });
        document.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });

        if (this.menuIcon) {
            this.menuIcon.addEventListener('click', () => {
                this.isOpen ? this.close() : this.open();
            });
        }
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.close());
        }
        if (this.overlay) {
            this.overlay.addEventListener('click', () => this.close());
        }

        // Sidebar logo click to reload
        if (this.sidebarLogo) {
            this.sidebarLogo.addEventListener('click', () => {
                window.location.reload();
            });
        }

        const navLinks = this.sidebar?.querySelectorAll('a');
        navLinks?.forEach(link => {
            link.addEventListener('click', () => {
                this.close(); // Close immediately when clicking a navigation link
            });
        });
    }


    handleTouchStart(e) {
        // Ignore if not mobile
        if (!this.isMobile()) {
            this.isSwiping = false;
            return;
        }

        const touch = e.touches[0];
        this.startX = touch.clientX;
        this.startY = touch.clientY;
        this.lastX = touch.clientX;
        this.lastTime = Date.now();

        // Allow swipe from ANYWHERE on screen (removed edge detection)
        this.isSwiping = true;
        this.hasPreventedDefault = false;

        if (this.sidebar) this.sidebar.style.transition = 'none';
        if (this.pageWrapper) this.pageWrapper.style.transition = 'none';
        // NOTE: Do NOT touch navbar transition — CSS body.sidebar-open handles it without jitter
        if (this.noticeBanner) this.noticeBanner.style.transition = 'none';
    }

    isSettingsPanelActive() {
        return document.getElementById('settingsPanel')?.classList.contains('active') ?? false;
    }

    handleTouchMove(e) {
        if (!this.isSwiping || !this.isMobile()) return;

        // Disable sidebar swipe if settings panel is open
        if (this.isSettingsPanelActive()) {
            this.isSwiping = false;
            this.resetSwipe();
            return;
        }

        const touch = e.touches[0];
        this.currentX = touch.clientX;
        this.currentY = touch.clientY;

        const deltaX = this.currentX - this.startX;
        const deltaY = this.currentY - this.startY;

        const now = Date.now();
        const timeDelta = now - this.lastTime;
        if (timeDelta > 0) {
            this.velocity = (this.currentX - this.lastX) / timeDelta;
        }
        this.lastX = this.currentX;
        this.lastTime = now;

        // Check if user is clearly scrolling vertically
        const isHorizontalEnough = Math.abs(deltaX) > Math.abs(deltaY) * 1.5;
        const hasMovedEnough = Math.abs(deltaX) > 10 || Math.abs(deltaY) > 10;

        if (hasMovedEnough && !isHorizontalEnough) {
            // User is scrolling vertically - cancel sidebar swipe
            this.isSwiping = false;
            this.resetSwipe();
            return;
        }

        if (isHorizontalEnough && Math.abs(deltaX) > 10) {
            // Confirmed horizontal swipe - update sidebar position
            if (!this.isOpen && deltaX > 0) {
                const progress = Math.min(deltaX / this.sidebarWidth, 1);
                this.updateSwipeProgress(progress, deltaX);
            } else if (this.isOpen && deltaX < 0) {
                const progress = Math.max(1 + (deltaX / this.sidebarWidth), 0);
                this.updateSwipeProgress(progress, deltaX);
            }
        }
    }

    clearSwipeTransitions() {
        if (this.sidebar) this.sidebar.style.transition = '';
        if (this.pageWrapper) this.pageWrapper.style.transition = '';
        // NOTE: Do NOT reset navbar transition — CSS handles it
        if (this.noticeBanner) this.noticeBanner.style.transition = '';
    }

    clearSwipeTransforms() {
        if (this.sidebar) {
            this.sidebar.style.transform = '';
            this.sidebar.style.boxShadow = '';
        }
        if (this.pageWrapper) this.pageWrapper.style.transform = '';
        // Navbar: clear inline transform; CSS body.sidebar-open state handles positioning
        if (this.navbar) this.navbar.style.transform = '';
        if (this.noticeBanner) this.noticeBanner.style.transform = '';
    }

    resolveSwipeAction(deltaX, deltaY) {
        const isHorizontalEnough = Math.abs(deltaX) > Math.abs(deltaY) * 1.2;
        if (!isHorizontalEnough) return;

        const progress = !this.isOpen
            ? Math.min(deltaX / this.sidebarWidth, 1)
            : Math.max(1 + (deltaX / this.sidebarWidth), 0);

        const shouldToggle = progress > 0.25 || Math.abs(this.velocity) > this.config.velocityThreshold;

        if (!this.isOpen && deltaX > this.config.swipeThreshold && shouldToggle) {
            this.open();
        } else if (this.isOpen && deltaX < -this.config.swipeThreshold && shouldToggle) {
            this.close();
        } else {
            this.resetSwipe();
        }
    }

    handleTouchEnd(e) {
        if (!this.isSwiping || !this.isMobile()) return;

        // Disable sidebar swipe if settings panel is open
        if (this.isSettingsPanelActive()) {
            this.isSwiping = false;
            this.resetSwipe();
            return;
        }

        this.clearSwipeTransitions();

        const deltaX = this.currentX - this.startX;
        const deltaY = this.currentY - this.startY;
        this.resolveSwipeAction(deltaX, deltaY);

        this.isSwiping = false;
        this.clearSwipeTransforms();
    }

    updateSwipeProgress(progress, deltaX) {
        progress = Math.max(0, Math.min(1, progress));

        const absVelocity = Math.abs(this.velocity);
        const velocityFactor = Math.min(absVelocity * 2, 1);

        if (this.sidebar) {
            if (!this.isOpen) {
                const translateX = -100 + (progress * 100);
                this.sidebar.style.transform = `translateX(${translateX}%)`;
            } else {
                const translateX = (deltaX / this.sidebarWidth) * 100;
                this.sidebar.style.transform = `translateX(${translateX}%)`;
            }

            const glowIntensity = progress * this.config.maxGlowIntensity + (velocityFactor * 0.2);
            const glowBlur = 10 + (progress * 15) + (velocityFactor * 10);
            const glowColor = this.hexToRgba(this.config.glowColor, glowIntensity);

            this.sidebar.style.borderRight = `2px solid ${glowColor}`;
            this.sidebar.style.boxShadow = `0 0 ${glowBlur}px ${glowColor}`;
        }

        const updateTransform = (element) => {
            if (!element) return;
            if (!this.isOpen) {
                element.style.transform = `translateX(${progress * this.sidebarWidth}px)`;
            } else {
                element.style.transform = `translateX(${this.sidebarWidth + deltaX}px)`;
            }
        };

        updateTransform(this.pageWrapper);
        // Navbar is intentionally excluded — CSS body.sidebar-open nav handles its position
        // to avoid conflicting with the fixed translateX(-50%) centering transform
        updateTransform(this.noticeBanner);

        if (this.overlay) {
            this.overlay.style.opacity = progress * 0.5;
            this.overlay.style.pointerEvents = progress > 0 ? 'auto' : 'none';
        }
    }

    open() {
        if (this.isOpen) return;

        this.isOpen = true;
        this.sidebar?.classList.add('active');
        this.overlay?.classList.add('active');
        document.body.classList.add('sidebar-open');

        // Lock main page scroll while sidebar is open
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';

        // Clear any lingering inline transforms
        if (this.sidebar) this.sidebar.style.transform = '';
        if (this.pageWrapper) this.pageWrapper.style.transform = '';
        // Navbar: clear any accidental inline transform so CSS body.sidebar-open takes over cleanly
        if (this.navbar) this.navbar.style.transform = '';
        if (this.noticeBanner) this.noticeBanner.style.transform = '';

        this.animateOpen();
    }

    close() {
        if (!this.isOpen) return;

        this.isOpen = false;
        this.sidebar?.classList.remove('active');
        this.overlay?.classList.remove('active');
        document.body.classList.remove('sidebar-open');

        // Restore main page scroll
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';

        // Explicitly clear all inline transforms to prevent blank screen
        if (this.sidebar) {
            this.sidebar.style.transform = '';
            this.sidebar.style.transition = '';
        }
        if (this.pageWrapper) {
            this.pageWrapper.style.transform = '';
            this.pageWrapper.style.transition = '';
        }
        // Navbar: only clear inline transform — CSS body.sidebar-open handles its position
        if (this.navbar) {
            this.navbar.style.transform = '';
            // Do NOT clear transition here — let CSS transition rule take over
        }
        if (this.noticeBanner) {
            this.noticeBanner.style.transform = '';
            this.noticeBanner.style.transition = '';
        }

        this.animateClose();
    }

    animateOpen() {
        if (this.sidebar) {
            setTimeout(() => {
                // Subtle glass-edge divider — brand accent, low opacity, no harsh glow
                this.sidebar.style.borderRight = '1px solid rgba(99, 102, 241, 0.25)';
                this.sidebar.style.boxShadow = '4px 0 24px rgba(99, 102, 241, 0.12), 2px 0 8px rgba(0, 0, 0, 0.35)';
            }, 50);
        }
    }

    animateClose() {
        if (this.sidebar) {
            this.sidebar.style.borderRight = '';
            this.sidebar.style.boxShadow = '';
        }
    }

    resetSwipe() {
        if (this.sidebar) {
            this.sidebar.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            this.sidebar.style.transform = this.isOpen ? 'translateX(0)' : 'translateX(-100%)';
            setTimeout(() => {
                this.sidebar.style.transition = '';
            }, 300);
        }

        const resetTransform = (element) => {
            if (!element) return;
            element.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            element.style.transform = this.isOpen ? `translateX(${this.sidebarWidth}px)` : 'translateX(0)';
            setTimeout(() => {
                element.style.transition = '';
            }, 300);
        };

        resetTransform(this.pageWrapper);
        // Navbar excluded from resetTransform — CSS body.sidebar-open handles it
        if (this.navbar) this.navbar.style.transform = '';
        resetTransform(this.noticeBanner);

        if (this.overlay) {
            this.overlay.style.opacity = this.isOpen ? '1' : '0';
        }
    }

    updateSidebarWidth() {
        if (this.sidebar) {
            this.sidebarWidth = this.sidebar.offsetWidth || 260;
            document.documentElement.style.setProperty('--sidebar-width', `${this.sidebarWidth}px`);
        }
    }

    handleResize() {
        this.updateSidebarWidth();
        if (!this.isMobile() && this.isOpen) {
            this.close();
        }
    }

    hexToRgba(hex, alpha = 1) {
        hex = hex.replace('#', '');
        const r = Number.parseInt(hex.substring(0, 2), 16);
        const g = Number.parseInt(hex.substring(2, 4), 16);
        const b = Number.parseInt(hex.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
}

/**
 * Initialize sidebar
 */
export function initSidebar() {
    console.log('✅ Sidebar module initialized');

    const sidebarSwipe = new MobileSidebarSwipe({
        glowColor: '#6366f1',   // Brand accent — indigo
        maxGlowIntensity: 0.25, // Subtle — not harsh
        swipeThreshold: 30,
        velocityThreshold: 0.3
    });

    return sidebarSwipe;
}

export { MobileSidebarSwipe };

