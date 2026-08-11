---
name: Algerian Velocity
colors:
  surface: '#f9f9ff'
  surface-dim: '#d1daf4'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3ff'
  surface-container: '#e9edff'
  surface-container-high: '#e1e8ff'
  surface-container-highest: '#d9e2fc'
  on-surface: '#121b2e'
  on-surface-variant: '#434652'
  inverse-surface: '#273044'
  inverse-on-surface: '#edf0ff'
  outline: '#747783'
  outline-variant: '#c3c6d4'
  surface-tint: '#315bb1'
  primary: '#0a4096'
  on-primary: '#ffffff'
  primary-container: '#2f59af'
  on-primary-container: '#c7d5ff'
  inverse-primary: '#b1c5ff'
  secondary: '#4658ac'
  on-secondary: '#ffffff'
  secondary-container: '#94a6ff'
  on-secondary-container: '#24388b'
  tertiary: '#3c4b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#516400'
  on-tertiary-container: '#c7e16d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#b1c5ff'
  on-primary-fixed: '#001946'
  on-primary-fixed-variant: '#0e4298'
  secondary-fixed: '#dde1ff'
  secondary-fixed-dim: '#b9c3ff'
  on-secondary-fixed: '#001257'
  on-secondary-fixed-variant: '#2d3f93'
  tertiary-fixed: '#d3ee78'
  tertiary-fixed-dim: '#b7d15f'
  on-tertiary-fixed: '#171e00'
  on-tertiary-fixed-variant: '#3d4c00'
  background: '#f9f9ff'
  on-background: '#121b2e'
  surface-variant: '#d9e2fc'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: Inter
    fontSize: 16px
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
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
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
  margin-mobile: 16px
  gutter-mobile: 12px
---

## Brand & Style

This design system is built for a premium delivery experience in Algeria, balancing high-speed efficiency with deep-rooted local trust. The visual direction follows a **Corporate / Modern** aesthetic, heavily influenced by Material Design 3 but refined with custom elevations and a specific geometric logic to feel more distinct and high-end.

The brand personality is reliable and energetic. It avoids the chaotic visuals often found in hyper-local logistics apps, opting instead for a systematic approach that prioritizes legibility, clean surfaces, and logical hierarchy. The goal is to evoke a sense of "premium utility"—a tool that works perfectly, looks professional, and feels native to the Android ecosystem.

## Colors

The palette is anchored by a dual-blue structure to establish authority and trust. **Primary Blue** is the engine of the UI, used for the most important interactive elements. **Deep Blue** provides the structural weight, used for headers and primary text to ensure high contrast and a premium feel.

The **Primary Green** acts as a high-visibility accent, signaling momentum and successful outcomes, while the **Dark Green** variant is reserved for text-based status indicators to meet accessibility standards. The **Surface** color is a cool-tinted light grey, reducing screen glare during long browsing sessions compared to pure white, while **Ink** provides a sharp, legible foundation for all body content.

## Typography

The design system utilizes **Inter** for all Latin and French text. It is chosen for its exceptional legibility on mobile screens and its neutral, technical character which supports the "fast" brand narrative.

Hierarchy is established through weight rather than extreme size shifts. Headers use **Bold (700)** or **Semi-Bold (600)** in Deep Blue. Body text uses **Regular (400)** in Ink for maximum readability. Labels and interactive utility text use **Medium (500)** to differentiate them from static content. For the Algerian market, ensure that price displays (DZD) use the `title-lg` or `headline-lg-mobile` roles to ensure clear financial transparency.

## Layout & Spacing

This design system employs a strict **8pt spacing system** to ensure consistency across all Android screen densities. 

The layout follows a **Fluid Grid** model:
- **Mobile:** 4-column grid with 16px side margins and 12px gutters.
- **Tablet:** 8-column grid with 24px side margins and 16px gutters.

Vertical rhythm is maintained by aligning all components to the 8px base unit. Touch targets for interactive elements must always maintain a minimum height/width of 48dp to comply with accessibility standards, regardless of the visual size of the asset.

## Elevation & Depth

Visual hierarchy is achieved through a combination of **Tonal Layers** and **Ambient Shadows**. 

1.  **Level 0 (Base):** The #F7F9FC surface.
2.  **Level 1 (Cards/Inputs):** Pure white (#FFFFFF) with a very soft, diffused shadow (Offset: 0, 2px; Blur: 8px; Opacity: 4% Black). Use a subtle 1px stroke in #E2E8F0 for added definition on light backgrounds.
3.  **Level 2 (Floating/Active):** Pure white with a more pronounced shadow (Offset: 0, 4px; Blur: 12px; Opacity: 8% Primary Blue). This is used for active Merchant cards or tracking sheets.
4.  **Level 3 (Modals/Sheets):** High-elevation shadows to suggest physical separation from the map or main feed.

Avoid heavy black shadows; instead, tint shadows with the Primary Blue to maintain a clean, modern aesthetic.

## Shapes

The shape language is intentional and tiered based on the component's scale and purpose:
- **Chips & Tags:** 8px radius (Smallest, most technical).
- **Buttons & Inputs:** 12px radius (Standard interaction units).
- **Product/Merchant Cards:** 16px radius (Major content containers).
- **Bottom Sheets & Modals:** 24px top-only radius (To feel soft and "organic" when sliding from the bottom).

All icons should follow a consistent 2px stroke weight with slightly rounded terminals to match the UI's geometry.

## Components

### App Bars
- **Top App Bar:** Centered or Left-aligned title in Deep Blue. Transparent background that transitions to White with a Level 1 shadow on scroll.
- **Search Bar:** Persistent 12px rounded input with a Primary Blue "Search" icon. Place within the 16px margin container.

### Navigation
- **Bottom Navigation:** 5-item layout. Active state uses the Primary Blue for the icon and label. Non-active items use Ink at 60% opacity. Include a subtle haptic feedback on tap.

### Cards
- **Merchant Card:** 16px roundedness. Top-half image, bottom-half white content area. Price, Rating, and Delivery Time must be clearly legible using `label-lg`.
- **Product Card:** Horizontal or Vertical format. Includes a "Quick Add" button (Primary Blue, 12px rounded).

### Order Status & Tracking
- **Indicators:** Use a "Stepper" logic. Completed steps in Primary Green, Active steps in Primary Blue (pulsing), and Upcoming steps in #E2E8F0.
- **Map Markers:** Teardrop shape for delivery address. Circular "Bike/Car" icon for the courier, using a Level 2 shadow to pop against the map.

### Form Elements
- **Inputs:** 12px rounded, white background, #E2E8F0 border. On focus, the border shifts to Primary Blue (2px).
- **Phone Input:** Must include a fixed "+213" prefix with an Algerian flag icon.
- **Buttons:** 12px rounded. Primary buttons use Primary Blue with White text. Secondary buttons use White background with Deep Blue text and 1px border.