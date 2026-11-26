---
name: Sustainable Elegance
colors:
  surface: '#fff8f4'
  surface-dim: '#ebd7c3'
  surface-bright: '#fff8f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1e6'
  surface-container: '#ffead7'
  surface-container-high: '#fae5d1'
  surface-container-highest: '#f4dfcb'
  on-surface: '#241a0e'
  on-surface-variant: '#454742'
  inverse-surface: '#3a2e21'
  inverse-on-surface: '#ffeedf'
  outline: '#767872'
  outline-variant: '#c6c7c0'
  surface-tint: '#5e5f5b'
  primary: '#5e5f5b'
  on-primary: '#ffffff'
  primary-container: '#f9f8f3'
  on-primary-container: '#71726e'
  inverse-primary: '#c7c7c2'
  secondary: '#705a4c'
  on-secondary: '#ffffff'
  secondary-container: '#f8dac8'
  on-secondary-container: '#755e50'
  tertiary: '#54634b'
  on-tertiary: '#ffffff'
  tertiary-container: '#ecfdde'
  on-tertiary-container: '#67765d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e3e3de'
  primary-fixed-dim: '#c7c7c2'
  on-primary-fixed: '#1b1c19'
  on-primary-fixed-variant: '#464744'
  secondary-fixed: '#fbddca'
  secondary-fixed-dim: '#dec1af'
  on-secondary-fixed: '#28180d'
  on-secondary-fixed-variant: '#574335'
  tertiary-fixed: '#d7e8c9'
  tertiary-fixed-dim: '#bbccae'
  on-tertiary-fixed: '#121f0c'
  on-tertiary-fixed-variant: '#3d4b34'
  background: '#fff8f4'
  on-background: '#241a0e'
  surface-variant: '#f4dfcb'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  quote:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '400'
    lineHeight: 32px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style
The design system embodies a premium, editorial aesthetic tailored for the high-end sustainable fashion market. It prioritizes "Sustainable Elegance" by blending high-fashion sophistication with an organic, grounded warmth. 

The visual language draws heavily from **Minimalism** and **Editorial Design**, utilizing expansive negative space to allow high-quality photography to serve as the primary visual driver. The interface should feel like a digital boutique—quiet, intentional, and curated. 

The emotional response is one of calm luxury; it avoids the frantic patterns of traditional e-commerce in favor of a relaxed, gallery-like browsing experience. Motion should be fluid and decelerated, echoing the drape of premium fabrics.

## Colors
The palette is built on a foundation of warm, organic neutrals that evoke natural fibers and limestone. 

- **Primary Canvas:** Ivory and Cream are used for large surfaces to maintain a light, airy feel.
- **Typography:** Soft Black and Deep Brown provide high contrast for legibility while remaining softer than pure black.
- **Accents:** Sage Green and Dusty Rose are used sparingly for status indicators, category highlights, or seasonal promotions. Burgundy is reserved for high-impact calls to action or "Limited Edition" markers.
- **Interaction:** State changes should favor subtle shifts in tonal depth (e.g., Ivory to Cream) rather than aggressive color swings.

## Typography
The typographic hierarchy relies on the tension between the classic, high-contrast serif **Playfair Display** and the functional, modern **Inter**.

- **Serif Usage:** Reserved for headlines, product names, and editorial storytelling. It should be typeset with generous leading to maintain an "open" feel.
- **Sans-Serif Usage:** Used for body copy, UI controls, and technical product details. It provides a clean, neutral counterpoint to the decorative serif.
- **Editorial Labels:** Use the `label-caps` style for categories, breadcrumbs, and small UI metadata to create a structured, organized look reminiscent of magazine mastheads.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy for desktop to maintain editorial control over image compositions, transitioning to a fluid model for mobile.

- **Rhythm:** A base 4px unit governs all spacing. However, large-scale components should utilize much larger gaps (80px, 120px) to signify luxury through "wasted" space.
- **Grid:** Use a 12-column grid for desktop. Elements should often be offset (e.g., a 5-column image next to a 4-column text block with a 1-column gap) to create a dynamic, non-standard layout.
- **Mobile:** Margins are reduced, but vertical spacing between sections remains high to prevent the UI from feeling cluttered.

## Elevation & Depth
Depth is achieved through **Tonal Layers** and **Low-contrast Outlines** rather than heavy shadows.

- **Surface Tiers:** Use the primary `Ivory` for the base background and `Cream` or `Champagne` for inset cards or container sections.
- **Borders:** Use thin (1px) borders in `Warm Beige` or `Neutral-300` to define boundaries without adding visual weight.
- **Shadows:** When necessary for floating elements (like a cart drawer), use extremely soft, elongated ambient shadows: `box-shadow: 0 20px 40px rgba(61, 43, 31, 0.05)`.
- **Imagery:** Photos should be treated as the highest layer of depth, often overlapping subtle background shapes or text.

## Shapes
This design system uses **Soft** geometric shapes to maintain a professional, architectural feel.

- **Corners:** A 4px radius (`rounded-lg` in this system's scale) is the maximum allowed for buttons and cards. This slight softening prevents the UI from feeling aggressive while remaining significantly sharper than consumer-grade apps.
- **Media:** Images should generally remain sharp (0px) to mimic physical lookbooks, or use the 4px radius for a subtle modern touch.
- **Icons:** Use thin-stroke (1px or 1.5px) icons with open paths to match the light weight of the typography.

## Components
- **Buttons:** Primary buttons use `Soft Black` backgrounds with `Ivory` text, sharp 2px corners, and generous horizontal padding. Ghost buttons use a 1px `Deep Brown` border.
- **Inputs:** Underline-only inputs or very light `Warm Beige` fills. Focus states should be indicated by a subtle darkening of the bottom border.
- **Product Cards:** Minimalist approach. Image first, followed by the product name in `Playfair Display` and price in `Inter`. No heavy borders; use whitespace to separate items.
- **Chips/Filters:** Use the `label-caps` typography style. Selected states should be indicated by a `Champagne` background or a simple underline.
- **Navigation:** A centered, persistent top navigation with plenty of breathing room. Hover states for menu items should trigger a slow fade-in of a thin underline.
- **Imagery Placeholders:** Always maintain 4:5 or 2:3 aspect ratios to mirror fashion photography standards.