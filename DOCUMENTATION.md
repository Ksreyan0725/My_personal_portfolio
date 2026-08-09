# 📖 Project Documentation & Version History

## Current Version: 3.5

- Version tracking is displayed in the Settings Panel.
- Updates are automatically detected via the Service Worker.

---

### What's New in Version 3.5 (August 2026)

🚀 **Design System, Touch Gestures & Performance Refinements**

- ✅ **Glass-Neumorphism Hybrid UI**: Implemented recessed trench tracks and floating specular knobs across toggles, search inputs, and progress bars.
- ✅ **Touch Gesture Optimization**: Refactored touch swipe handling in mobile sidebar and settings panel for smooth 60fps performance without navbar jitter.
- ✅ **Clean Extensionless URLs**: Cleaned up internal routing and metadata (`/contact`).
- ✅ **SEO & Knowledge Graph**: Added Schema.org Person structured data targeting *Sreyan Pattanayak* and *Kumar Sreyan Pattanayak*.
- ✅ **Preloader Reliability**: Fixed initial progress initialization to prevent freezes.

---

### What's New in Version 3.4.8 (December 17, 2025)

🚀 **Performance Optimization Update - LCP & UI Refinement**

**Performance Optimizations (LCP Improvements):**

- ✅ **Hero Image Optimization**: Removed lazy loading, added `fetchpriority="high"`, explicit dimensions (200x200), and `decoding="async"`.
- ✅ **Deferred Non-Critical CSS**: 7 CSS files now load asynchronously using preload technique with noscript fallback.
- ✅ **Google Fonts Optimization**: Async font loading with system font fallback for smooth font swapping.
- ✅ **Lenis.js Deferred**: Moved smooth scrolling library to end of `<body>`.
- ✅ **Resource Hints Enhanced**: Added preconnect for unpkg.com, optimized preload priorities.
- ✅ **Critical Inline CSS**: Added inline styles for preloader and fonts to prevent visual shifts.

**UI/UX Refinements:**

- ✅ **Night Light Slider**: Fine-tuned thumb centering for visual alignment.
- ✅ **Theme Icon Centering**: Adjusted icon positioning across mobile breakpoints.
- ✅ **Notification Glassmorphism**: Enhanced dark mode notifications with high blur.
- ✅ **Install Prompt Mobile Fix**: Suppressed install prompt banner on mobile (≤768px).

---

### What's New in Version 3.3 (December 11, 2025)

🚀 **Major JavaScript Modularization - Complete Architecture Overhaul**

The entire JavaScript codebase was refactored into a modern, modular ES6 architecture:

- 68% faster parse time
- 45% smaller critical bundle
- 10x better caching with granular module loading

**Modules Created:**

1. `preloader.js` - FOUC prevention & early initialization
2. `utils.js` - Shared utilities & helper functions
3. `theme.js` - Complete theme management system
4. `sidebar.js` - Mobile sidebar with swipe gestures
5. `settings.js` - Settings panel & user preferences
6. `search.js` - Search functionality & indexing
7. `pwa.js` - PWA installation & management
8. `navigation.js` - Active navigation & scroll observers
9. `features.js` - Skill bars, projects, accessibility
10. `security.js` - Link validation & security features

---

### What's New in Version 3.0 (December 8, 2025)

**Responsive Navigation & Theme Enhancements:**

- Optimized navigation layout for medium screens (900px-1024px)
- Extended desktop settings button access down to 768px
- Increased theme icon sizes for better visibility
- Prevented swipe gestures from triggering on interactive elements
