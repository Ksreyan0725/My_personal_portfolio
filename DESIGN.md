# Design System Specification (Glass-Neumorphism Hybrid)

## 1. Design Philosophy

The portfolio interface utilizes a **Glass-Neumorphism Hybrid** design system (also referred to as *Soft UI Depth Architecture*). It blends tactile 3D physical depth cues (recessed trench slots and raised convex capsule controls) with modern translucent glassmorphism (`backdrop-filter: blur()`).

---

## 2. Component Specifications

### 2.1 3D Recessed Trench Track (Inset Neumorphism)

* **Concept**: Creates the visual illusion of a physical, half-pipe channel carved into the screen background.
* **Geometry**: Full half-circle rounded track ends (`border-radius: 9999px`).
* **Depth Shadows**: Multi-layered inset channel shadows (`box-shadow: inset 0 4px 10px rgba(0, 0, 0, 0.65), inset 0 1px 3px rgba(0, 0, 0, 0.8)`).
* **Applied UI Areas**:
  1. **Theme Slider Track** (`.theme-slider-track`)
  2. **Settings Toggle Switches** (`.toggle-switch`)
  3. **Desktop Navigation Search Bar** (`.search-input`)
  4. **Skills Progress Tracks** (`.progress-bar`, `.skill-bar-container`)

### 2.2 3D Convex Medicine Capsule Controls (Outset Neumorphism)

* **Concept**: 3D floating volume indicator that sits inside the recessed trench, featuring realistic cylindrical top-down lighting.
* **Volume Gradient**: 180-degree top-to-bottom color spectrum (`linear-gradient(180deg, #818cf8 0%, #4f46e5 50%, #312e81 100%)`).
* **Rim Highlights**: Specular top highlight line (`inset 0 1.5px 1px rgba(255, 255, 255, 0.7)`) and base shadow (`inset 0 -2px 3px rgba(0, 0, 0, 0.4)`).
* **Shadow Balance**: Symmetrical ambient drop glow (`box-shadow: 0 0 12px rgba(99, 102, 241, 0.45)`).

---

## 3. Light Mode & Dark Mode Formulas

### 3.1 Dark Mode Glass & Depth

* **Track Base**: Translucent frosted glass (`background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.12);`).
* **Trench Depth**: `box-shadow: inset 0 3px 8px rgba(0, 0, 0, 0.55), inset 0 1px 2px rgba(0, 0, 0, 0.7);`

### 3.2 Light Mode Glass & Contrast Balance

* **Navigation Bar**: Balanced glassmorphic formula (`linear-gradient(135deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.62) 100%); backdrop-filter: blur(20px);`).
* **Settings Panel**: `linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.68) 100%); backdrop-filter: blur(25px);`.
* **Search Results & Popups**: Solid base (`background: rgba(255, 255, 255, 0.98);`) to prevent background text bleed-through while maintaining crisp legibility.

---

## 4. Accessibility & Contrast Standards

* **WCAG Compliance**: High contrast text ratios (`color: #ffffff` in Dark Mode, `color: #000000` / `#0f172a` in Light Mode).
* **Focus States**: High-visibility accent outline with soft glow on active interactive elements (`box-shadow: 0 0 14px var(--accent-glow)`).
