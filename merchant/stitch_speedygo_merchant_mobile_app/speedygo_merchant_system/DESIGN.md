---
name: SpeedyGo Merchant System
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
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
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
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.5px
  number-xl:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  margin-horizontal: 16px
  gutter: 16px
  stack-sm: 4px
  stack-md: 12px
  stack-lg: 24px
  inset-squish: 12px 16px
  inset-square: 16px
---

## Brand & Style

The design system is engineered for operational excellence, catering specifically to merchants who require high-velocity information processing and dependable action execution. The brand personality is **Professional, Reliable, and Alert**. Unlike consumer-facing apps, this system prioritizes utility and clarity over decorative flair, adopting a **Modern Corporate** aesthetic with a foundation in Material Design 3 logic.

### Design Principles
*   **Operational Velocity:** Every pixel is optimized for quick scanning of orders and status updates.
*   **Bilingual Integrity:** Full structural support for French (LTR) and Arabic (RTL) ensuring equal legibility and optical balance in both scripts.
*   **Calm Awareness:** A clean, spacious interface that uses color only to signal importance, status changes, or required actions, reducing cognitive fatigue during long shifts.
*   **Tactile Reliability:** Large touch targets and high-contrast elements to ensure error-free operation in high-pressure kitchen or warehouse environments.

## Colors

The palette is divided into high-authority blues for navigation and semantic greens for operational health.

*   **Primary Blue (#2F59AF):** Used for primary actions, active navigation states, and interactive components.
*   **Deep Blue (#162B7F):** Reserved for high-emphasis headers and brand-heavy moments, providing a stable visual anchor.
*   **Primary Green (#BBD562):** Indicates the "Store Open" state, successful completion, and positive growth metrics.
*   **Dark Green (#7DAA35):** Used for accessible text on light backgrounds to ensure WCAG compliance while maintaining a positive semantic tone.
*   **Ink (#172033):** The primary color for typography and iconography, ensuring maximum contrast against the surface.
*   **Surface (#F7F9FC):** A cool, tinted white that reduces screen glare and distinguishes the background from white container cards.

## Typography

This system uses **Inter** for Latin characters and **Noto Sans Arabic** for Arabic script. The type scale is designed for data-heavy views where numerical clarity is paramount.

*   **Numerical Data:** Use `number-xl` or `headline-lg` for order IDs and prices. Ensure tabular lining figures are used for vertical alignment in lists.
*   **Bilingual Implementation:** When switching to Arabic, line heights must be increased by 15-20% to accommodate the taller ascenders and descenders of the script without causing overlaps.
*   **Hierarchy:** Use font weight rather than size alone to differentiate between labels and data values. Labels should consistently use the `label-lg` or `label-md` roles with a medium or semi-bold weight.

## Layout & Spacing

The system follows an **8pt Grid** to ensure logical scaling and consistent alignment.

*   **Grid Model:** A 12-column fluid grid for desktop and a 4-column fluid grid for mobile.
*   **Margins:** A fixed 16px horizontal margin on mobile ensures content doesn't bleed to the edge while maximizing available space for operational data.
*   **Stacking:** Use 12px (`stack-md`) for related elements within a card and 24px (`stack-lg`) to separate distinct sections or card groups.
*   **Density:** Maintain high-density layouts for list views but utilize generous 16px padding within cards to ensure data remains legible during quick scanning.

## Elevation & Depth

Visual hierarchy is achieved through a combination of **Tonal Layers** and **Soft Ambient Shadows**.

*   **Background:** The base layer is the `Surface` color (#F7F9FC).
*   **Cards:** Operational cards use a pure white (#FFFFFF) background with a subtle, low-opacity shadow (4% Alpha, 8px Blur, 2px Offset) to lift them slightly off the surface.
*   **Primary Modals/Dialogs:** Use a higher elevation with a 12% Alpha shadow to demand immediate attention for critical merchant alerts.
*   **Outlines:** Inputs and secondary buttons use a 1px border (#E2E8F0) instead of shadows to maintain a clean, "flat" functional feel.

## Shapes

The shape language is "Rounded" to provide a modern, accessible feel while maintaining professional structure.

*   **Inputs & Buttons:** A consistent 12px radius ensures large touch targets feel friendly yet precise.
*   **Cards:** Operational containers use a slightly larger 16px radius to soften the overall layout of the dashboard.
*   **Chips:** 8px radius distinguishes status indicators from actionable buttons.
*   **Consistency:** Avoid mixing sharp and rounded corners. All interactive and container elements must adhere to these specific radii to maintain system cohesion.

## Components

### Buttons
*   **Primary:** 48-52px height. Background: Primary Blue. Text: White (Bold).
*   **Secondary:** 48px height. Border: 1px Blue. Text: Primary Blue.
*   **Stateful:** Buttons must show a clear loading state (spinner) when processing orders to prevent double-tapping.

### Status Chips
*   **Design:** High-contrast background (low opacity version of semantic color) with 1px border and bold text.
*   **Icons:** Every status chip must include a leading icon (e.g., a clock for "Pending", a check for "Delivered").
*   **Semantic Colors:** Use `Primary Green` for Active/Success, `Warning` for Pending, and `Error` for Cancelled.

### Input Fields
*   **Structure:** Persistent labels above the field. Never use placeholders as the only label.
*   **Focus State:** 2px solid Primary Blue border with a soft blue glow.
*   **Support:** Full support for right-aligned text and icons when the locale is set to Arabic.

### Operational Cards
*   **Header:** Clear Order ID in `Deep Blue`.
*   **Content:** Key metrics (Time elapsed, Item count) must be prominent.
*   **Footer:** Clear, thick primary action (e.g., "Accept Order").

### Lists
*   **Spacing:** 16px vertical padding between list items.
*   **Dividers:** 1px width, color #E2E8F0. Dividers should not span the full width of the screen, stopping 16px from each edge.