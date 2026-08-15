---
name: Industrious Precision
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#5a4136'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#8e7164'
  outline-variant: '#e2bfb0'
  surface-tint: '#a04100'
  primary: '#a04100'
  on-primary: '#ffffff'
  primary-container: '#ff6b00'
  on-primary-container: '#572000'
  inverse-primary: '#ffb693'
  secondary: '#5f5e5f'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfe0'
  on-secondary-container: '#636263'
  tertiary: '#5d5f5f'
  on-tertiary: '#ffffff'
  tertiary-container: '#989999'
  on-tertiary-container: '#2f3132'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbcc'
  primary-fixed-dim: '#ffb693'
  on-primary-fixed: '#351000'
  on-primary-fixed-variant: '#7a3000'
  secondary-fixed: '#e5e2e3'
  secondary-fixed-dim: '#c8c6c7'
  on-secondary-fixed: '#1b1b1c'
  on-secondary-fixed-variant: '#474647'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-xl-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  stat-number:
    fontFamily: Montserrat
    fontSize: 56px
    fontWeight: '800'
    lineHeight: '1.0'
spacing:
  base: 8px
  section-gap-desktop: 128px
  section-gap-mobile: 64px
  grid-margin: 24px
  grid-gutter: 24px
  container-max-width: 1280px
---

## Brand & Style
The design system is engineered for a high-end construction and architectural firm. The brand personality is authoritative, resilient, and meticulously organized. It evokes an emotional response of trust, structural integrity, and forward-thinking engineering.

The visual style is **Corporate Modern with Brutalist influences**. It utilizes heavy-weight typography and a strict grid to mirror the physical stability of construction, while employing refined whitespace and high-quality imagery to maintain a premium, "high-end" market position. The interface should feel as solid as the structures the company builds.

## Colors
The palette is built on high-contrast interaction. 
- **Primary Orange (#FF6B00):** Used for critical call-to-actions, structural accents, and progress indicators. It represents energy and the industry's visual language (safety, activity).
- **Deep Charcoal (#1A1A1B):** Used for primary text and "Heavy" UI blocks. It provides a more sophisticated, premium alternative to pure black.
- **White (#FFFFFF):** The primary canvas color, ensuring the "high-end" feel through ample negative space.
- **Surface Gray (#F4F4F4):** Used for subtle section nesting and background fills to separate content blocks without adding visual noise.

## Typography
The typographic hierarchy uses **Montserrat** for all "Structural" elements (headings, stats, buttons) to convey strength. **Inter** is used for all "Informational" elements (body copy, descriptions) to ensure maximum legibility and a modern, systematic feel.

Headlines should be set with tight letter spacing to feel "locked in" and sturdy. Long-form body text should maintain a generous line height (1.6) to balance the heavy headlines with a sense of airy, high-end editorial design.

## Layout & Spacing
This design system utilizes a **12-column Fixed Grid** for desktop and a **4-column Fluid Grid** for mobile. 

The layout philosophy is "The Blueprint." Elements should align strictly to grid lines. Use oversized vertical padding (128px) between major sections to emphasize a premium, gallery-like experience. 

- **Full-Bleed Imagery:** Architectural photography should frequently break the container width to touch the edges of the screen, while text remains constrained to the 1280px central container.
- **Asymmetric Balance:** Occasionally offset text blocks against images to create a dynamic, modern architectural feel.

## Elevation & Depth
In line with the industrious theme, the design system avoids soft ambient shadows. Instead, it uses **Tonal Layering and Sharp Borders**.

- **Depth through Overlap:** Use a "Z-stack" where text containers (white or charcoal) physically overlap image edges by 40-80px.
- **Image Overlays:** All hero and background images must use a 40% to 60% black-to-transparent linear gradient or a solid 30% charcoal tint to ensure white text remains accessible.
- **Flat Elevation:** Interactive cards do not lift on hover; instead, they use a 2px inset primary orange border to indicate focus, maintaining a "flat and solid" physical metaphor.

## Shapes
The shape language is strictly **Sharp (0px)**. 

Every UI element—from buttons and input fields to project cards and image containers—must have square corners. This reinforces the concepts of precision, structural steel, and architectural drawing. Roundness is perceived as too "soft" for this specific industrious narrative.

## Components

### Hero Sections
- **Construction:** Full-height viewport image with a 50% charcoal overlay.
- **Typography:** Use `display-lg` for the main value proposition, left-aligned.
- **CTA:** Primary orange buttons positioned on the bottom-left of the text block.

### Project Grids
- **Style:** 2-column or 3-column masonry grid.
- **Hover State:** On hover, the image scales slightly (1.05x) within its sharp frame, and an orange overlay with "View Project" text appears.

### Service Cards
- **Structure:** Solid white background, 2px charcoal border. 
- **Content:** Icon (outlined, 32px), `headline-md`, and `body-md`.
- **Interaction:** On hover, the border-bottom thickens to 8px in primary orange.

### Statistics Counters
- **Visuals:** Large `stat-number` in primary orange.
- **Label:** `label-caps` in deep charcoal positioned directly beneath the number.
- **Layout:** Arranged in a horizontal row, often placed over a light gray (`#F4F4F4`) full-width band.

### Buttons
- **Primary:** Solid `#FF6B00` background, white uppercase text, `fontWeight: 700`.
- **Secondary:** Transparent background, 2px `#1A1A1B` border, charcoal text.
- **Behavior:** Transitions should be instant or very fast (150ms) to feel "mechanical."
