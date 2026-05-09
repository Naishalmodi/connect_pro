---
name: Executive Scan & Sync
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#44474c'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#74777d'
  outline-variant: '#c4c6cd'
  surface-tint: '#4f6073'
  primary: '#041627'
  on-primary: '#ffffff'
  primary-container: '#1a2b3c'
  on-primary-container: '#8192a7'
  inverse-primary: '#b7c8de'
  secondary: '#006d37'
  on-secondary: '#ffffff'
  secondary-container: '#6bfe9c'
  on-secondary-container: '#00743a'
  tertiary: '#001727'
  on-tertiary: '#ffffff'
  tertiary-container: '#002c47'
  on-tertiary-container: '#3398da'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4fb'
  primary-fixed-dim: '#b7c8de'
  on-primary-fixed: '#0b1d2d'
  on-primary-fixed-variant: '#38485a'
  secondary-fixed: '#6bfe9c'
  secondary-fixed-dim: '#4ae183'
  on-secondary-fixed: '#00210c'
  on-secondary-fixed-variant: '#005228'
  tertiary-fixed: '#cce5ff'
  tertiary-fixed-dim: '#92ccff'
  on-tertiary-fixed: '#001d31'
  on-tertiary-fixed-variant: '#004b73'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  h1:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  margin: 16px
  gutter: 12px
---

## Brand & Style

The visual identity of this design system centers on **Digital Precision** and **Executive Trust**. It is tailored for high-performance professionals who require a tool that feels like a natural extension of their workflow. The aesthetic is rooted in **Corporate Modernism**, prioritizing functional clarity, high-density information management, and a sense of calm organization.

By utilizing a restrained color palette and generous whitespace, the system ensures that the user's data—the business contacts—remains the focal point. The interface avoids unnecessary ornamentation, leaning into a "utilitarian-premium" feel where every element has a logical purpose.

## Colors

The color strategy uses contrast to drive efficiency. 
- **Primary (Deep Navy):** Used for navigation, headers, and text to establish authority and stability.
- **Secondary (Action Green):** Reserved exclusively for high-intent actions like "Scan Card" or "Save Contact," acting as a psychological green light for progress.
- **Tertiary (Vibrant Blue):** Used for interactive secondary elements, such as email links, phone numbers, or filtering chips.
- **Backgrounds:** A tiered system of `#FFFFFF` for primary cards and `#F8F9FA` for page backgrounds to create subtle structural separation without using heavy lines.

## Typography

This design system utilizes **Inter** for its exceptional legibility on mobile screens and its neutral, systematic character. 

Hierarchy is established primarily through weight and color rather than drastic scale changes. 
- **Contact Names:** Set in `h3` or `h2` to anchor the card.
- **Contact Details:** Use `body-md` for high information density in lists.
- **Metadata:** Use `label-caps` in a medium-gray tint for field labels (e.g., "MOBILE", "OFFICE") to ensure they are readable but do not compete with the actual contact data.

## Layout & Spacing

The layout follows a **Fluid Grid** model optimized for one-handed mobile use. 
- **Margins:** A standard 16px (md) lateral margin ensures content doesn't feel cramped against the bezel.
- **Stacking:** Vertical rhythm is built on an 8px base unit. 
- **Content Grouping:** Use 24px (lg) spacing between logical groups (e.g., separating "Personal Info" from "Company Info").
- **Touch Targets:** All interactive elements must maintain a minimum 44x44px hit area, regardless of their visual size.

## Elevation & Depth

This design system uses a **Tonal Layering** approach combined with **Ambient Shadows** to define hierarchy. 

- **Surface 0 (Background):** Light Grey (`#F8F9FA`).
- **Surface 1 (Cards/Inputs):** Pure White (`#FFFFFF`).
- **Shadows:** Use a single, soft shadow style for elevated elements. 
  - *Shadow Spec:* `0px 4px 12px rgba(26, 43, 60, 0.08)`. The shadow color is tinted with the Primary Navy to keep the UI looking "high-tech" and cohesive rather than using muddy blacks.
- **Interaction:** On press, cards should decrease elevation (shrink shadow) to provide tactile feedback of "pushing" the element into the screen.

## Shapes

The shape language is **Refined and Structured**. 
- **Standard Radius:** A 0.5rem (8px) radius is the default for buttons, input fields, and small cards. This offers a modern, approachable feel while maintaining a professional edge.
- **Large Radius:** For primary contact cards or scan-preview containers, use 1rem (16px) to create a distinct "container" feel.
- **Iconography:** Use a consistent 2px stroke weight with slightly rounded terminals to match the component corner radius.

## Components

### Buttons
- **Primary (Action):** Action Green background, White text. High-visibility for "Save" or "Scan."
- **Secondary:** Deep Navy outline or transparent background with Primary text. Used for "Cancel" or "Edit."
- **Floating Action Button (FAB):** A circular or "Super-ellipse" green button at the bottom right for the "Scan" function, featuring a white camera icon.

### Input Fields
- **Style:** Outlined with a subtle 1px border (`#D1D5DB`). 
- **Focus State:** Border transitions to Primary Navy with a 2px thickness. 
- **Labels:** Floating or top-aligned `label-caps` for clarity during data entry.

### Contact Cards
- **Structure:** White background, 8px rounded corners, subtle ambient shadow.
- **Layout:** Left-aligned icon or avatar, followed by Name (Semi-bold) and Title (Regular). Contact actions (Call, Email) should be positioned as clear icon-buttons on the right or bottom row.

### Chips & Tags
- **Usage:** For categorizing contacts (e.g., "Lead," "Client," "Conference 2024").
- **Style:** Light blue tint background (`#3498DB` at 10% opacity) with blue text, 4px radius.

### Scanning Interface
- **Viewfinder:** A high-contrast white frame with "bracketed" corners that pulses when a business card is detected.
- **Feedback:** Haptic vibration upon successful capture, followed by a transition to an OCR-review card.