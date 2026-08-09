# 💼 Kumar Sreyan Pattanayak - Personal Portfolio

A modern, accessible, and high-performance personal portfolio website built with HTML5, Vanilla CSS3, and Modular ES6 JavaScript. This project showcases my skills, software engineering projects, and professional journey.

🌐 Live Site: [https://ksreyan0725.github.io/My_personal_portfolio/](https://ksreyan0725.github.io/My_personal_portfolio/)

---

## 📋 Project Overview

This portfolio website is designed to be fast, accessible, and user-friendly. It features a clean, modern Glass-Neumorphism Hybrid aesthetic with smooth animations and depth effects. The site is fully responsive and works seamlessly across mobile, tablet, and desktop viewports.

Hosted on GitHub Pages with automatic deployment.

---

## ✨ Key Features

### 📱 Progressive Web App (PWA)

The website is built as a Progressive Web App, enabling it to be installed natively on mobile and desktop:

- **Smart Install System**: Centralized install section in Settings Panel with automatic platform detection
- **Update Notifications**: Automatic alerts when a new version is available
- **Offline Support**: Service Worker enables offline browsing with intelligent caching
- **Standalone Mode**: Runs in native standalone window without browser UI when installed
- **Cross-Platform**: Tested on Android, iOS, Windows, macOS, and Linux

### 🎨 User Experience & Design System

- **Glass-Neumorphism Hybrid**: Sunken trench tracks combined with 3D floating capsule knobs and frosted glass elements
- **Dark/Light Theme System**: Persistent data-attribute driven theme preference with smooth transitions
- **Mobile Sidebar Navigation**: Touch and swipe-enabled side menu with gesture support and smooth spring physics
- **Centralized Settings Panel**: Drag-to-dismiss sheet for theme, Night Light tint, and PWA installation
- **Instant Client-side Search**: Multi-index search overlay for fast navigation across projects and sections

### ♿ Accessibility

- Semantic HTML5 structure for optimal screen reader support
- High contrast WCAG AAA compliant text styling across light and dark modes
- Full keyboard navigation support and focus indicators

### 🔍 Search Engine Optimization (SEO)

- Comprehensive meta tags, Open Graph, and Twitter Cards
- Schema.org JSON-LD Person structured data for search engine Knowledge Graph indexing
- Clean extensionless URLs for optimal URL structure

---

## 🛠️ Technology Stack

- **Frontend**: Core HTML5, Vanilla CSS3, ES6+ JavaScript
- **PWA**: Service Workers, Web App Manifest
- **Architecture**: Modular ES6 modules for optimized performance
- **Hosting**: GitHub Pages

### 🏗️ Modular JavaScript Architecture

The codebase uses a clean modular architecture:

- `preloader.js` - Preloader initialization & LCP optimization
- `utils.js` - Shared utilities & helper functions
- `theme.js` - Data-attribute theme management
- `sidebar.js` - Mobile sidebar with touch & swipe gesture detection
- `settings.js` - Settings panel, swipe-to-close & Night Light tint
- `search.js` - Search functionality & index builder
- `pwa.js` - Service worker lifecycle & PWA prompt
- `navigation.js` - Active navigation & scroll observers
- `features.js` - Interactive skill bars, projects, copy links
- `security.js` - Input safety & link validation

---

## 📁 Project Structure

```text
My_personal_portfolio/
|-- assets/
|   |-- css/
|   |   |-- contact.css
|   |   |-- core.css
|   |   |-- install-button.css
|   |   |-- navigation.css
|   |   |-- preloader.css
|   |   |-- print.css
|   |   |-- responsive.css
|   |   |-- search.css
|   |   |-- settings.css
|   |   |-- sidebar.css
|   |   |-- skeleton.css
|   |   |-- theme-schedule.css
|   |-- docs/
|   |-- icons/
|   |-- images/
|   |-- js/
|       |-- modules/
|       |   |-- features.js
|       |   |-- navigation.js
|       |   |-- preloader.js
|       |   |-- pwa.js
|       |   |-- search.js
|       |   |-- security.js
|       |   |-- settings.js
|       |   |-- sidebar.js
|       |   |-- theme.js
|       |   |-- utils.js
|       |-- constants.js
|       |-- contact.js
|       |-- main.js
|-- pages/
|   |-- 404.html
|   |-- maintenance.html
|   |-- pdf-viewer.html
|   |-- thank-you.html
|-- contact.html
|-- DESIGN.md
|-- DOCUMENTATION.md
|-- DOMAIN_MIGRATION_TASK.md
|-- index.html
|-- manifest.json
|-- README.md
|-- robots.txt
|-- sitemap.xml
|-- sw.js
```

---

## 🧪 Testing & Verification

The website has been thoroughly tested across:

- **Browsers**: Chrome, Firefox, Safari, Edge
- **Devices**: Desktop, Tablet, Mobile (iOS & Android)
- **Viewports**: 320px to 4K displays
- **Accessibility**: WCAG 2.1 Level AA/AAA contrast compliance

---

📚 For version history and architectural details, see [DOCUMENTATION.md](DOCUMENTATION.md) and [DESIGN.md](DESIGN.md).

## 📄 License

This project is distributed under the MIT License.

---

Made with ❤️ by **Kumar Sreyan Pattanayak**
