---
name: Vitesse System
colors:
  surface: '#faf8ff'
  surface-dim: '#dad9e1'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3fb'
  surface-container: '#eeedf5'
  surface-container-high: '#e8e7ef'
  surface-container-highest: '#e2e2ea'
  on-surface: '#1a1b21'
  on-surface-variant: '#434652'
  inverse-surface: '#2f3036'
  inverse-on-surface: '#f0f0f8'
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
  background: '#faf8ff'
  on-background: '#1a1b21'
  surface-variant: '#e2e2ea'
typography:
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  price-display:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  edge-margin: 16px
  gutter: 12px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
  touch-target: 48px
---

## Brand & Style

The design system is engineered for the high-stakes environment of Algerian logistics. It projects a personality of **unwavering reliability, speed, and professional trust**. Given the primary user is a driver operating in high-glare outdoor conditions, the visual language prioritizes instant glanceability and "fat-finger" hit targets for one-handed use.

The aesthetic follows a **Corporate Modern** style with **Tactile** influences. This means high-contrast utility paired with subtle physical metaphors—like gentle shadows and clear button states—that reassure the user of their actions. The focus is on a tool-like efficiency that feels premium and dependable, rather than a consumer social app.

## Colors

The palette is anchored in trust and clarity. 

- **Primary Blue (#2F59AF):** Used for primary actions, branding, and active navigational elements. 
- **Deep Blue (#162B7F):** Reserved for high-emphasis headers and critical status text to ensure maximum legibility against light backgrounds.
- **Primary Green (#BBD562):** Used as a high-visibility signal for "Online" status and secondary success indicators.
- **Dark Green (#7DAA35):** The primary color for "Complete" buttons, successful delivery text, and monetary gains, ensuring AA accessibility.
- **Surface & Ink:** The background is a cool, low-glare blue-grey (#F7F9FC) to reduce eye strain, while text uses Ink (#172033) for near-perfect contrast.

## Typography

**Hanken Grotesk** is chosen for its exceptional legibility and modern, technical feel. It performs well at small sizes and remains sharp under varying screen brightness levels typical for outdoor courier work.

- **Scale:** The scale is slightly larger than standard mobile apps to account for vibration and distance when the phone is mounted on a dashboard.
- **Weights:** Use Bold (700) for headlines to create a clear information hierarchy. Medium (500) and Semi-Bold (600) are used for interactive labels to differentiate them from static body text.
- **Price Display:** A specialized weight and size for earnings and delivery fees to provide immediate psychological reward for the driver.

## Layout & Spacing

The layout is a **Fluid Mobile Grid** optimized for a 390x844px canvas. It utilizes a 4-column system with 16px side margins.

- **Vertical Rhythm:** Built on a 4px baseline. Most components use 16px (stack-md) spacing to maintain a clean, airy feel that prevents information overload.
- **One-Handed Optimization:** Critical actions (Accept Order, Complete Delivery) are placed in the "Natural Zone" (bottom third of the screen). 
- **Touch Targets:** No interactive element is smaller than 48x48px to ensure accuracy while the driver is in transit or wearing gloves.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Ambient Shadows**.

- **Level 0 (Base):** The Surface (#F7F9FC) background.
- **Level 1 (Cards):** White (#FFFFFF) containers with a very soft, diffused shadow (Y: 2px, Blur: 8px, 4% Opacity Ink). This separates delivery tasks from the background.
- **Level 2 (Active Modals/Floating Actions):** Elevated elements use a more pronounced shadow (Y: 4px, Blur: 12px, 8% Opacity Primary Blue) to indicate they are "above" the map or current task.
- **Contrast Borders:** Use 1px borders in a slightly darker shade of the surface color (#E1E8F0) for card-internal dividers instead of heavy shadows.

## Shapes

The design system uses a **Rounded** (Radius: 8px-12px) shape language. This softens the professional "tool" aesthetic, making the app feel modern and approachable rather than purely industrial.

- **Standard Components:** 8px radius for buttons and input fields.
- **Large Components:** 16px-24px (rounded-lg/xl) for primary cards and bottom sheets to give them a distinct, tactile feel that differentiates "container" from "content."

## Components

- **Buttons:** Primary buttons use the Primary Blue with white text. Use a "Full Width" style for main actions at the bottom of the screen. The "Accept" button uses a distinct pulse or Green highlight to signal urgency.
- **Chips/Status Badges:** "Online" status uses Primary Green background with Dark Green text. "Offline" uses a neutral grey. These should have a pill-shape (rounded-full) to distinguish them from actionable buttons.
- **Input Fields:** High-contrast borders (1.5px) in inactive states, turning Primary Blue on focus. Labels should never disappear (use floating labels) to ensure context isn't lost during data entry.
- **Delivery Cards:** The core component. Features the destination address in Headline-SM, a clear secondary color for the "Earnings" preview, and a prominent 12px margin between the card edge and content.
- **Checkboxes & Radios:** Use 24x24px hit areas within a list item of at least 56px height. Use Primary Blue for the active state to ensure visibility.
- **Map Interaction:** Floating Action Buttons (FABs) for "Recenter" or "Support" should be circular with Level 2 elevation.