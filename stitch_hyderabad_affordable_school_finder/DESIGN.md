---
name: Academic Clarity
colors:
  surface: '#f8f9ff'
  surface-dim: '#d1dbec'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dfe9fa'
  surface-container-highest: '#d9e3f4'
  on-surface: '#121c28'
  on-surface-variant: '#434654'
  inverse-surface: '#27313e'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c5d7'
  surface-tint: '#1353d8'
  primary: '#003fb1'
  on-primary: '#ffffff'
  primary-container: '#1a56db'
  on-primary-container: '#d4dcff'
  inverse-primary: '#b5c4ff'
  secondary: '#006c4a'
  on-secondary: '#ffffff'
  secondary-container: '#82f5c1'
  on-secondary-container: '#00714e'
  tertiary: '#694100'
  on-tertiary: '#ffffff'
  tertiary-container: '#895600'
  on-tertiary-container: '#ffd6a8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b5c4ff'
  on-primary-fixed: '#00174d'
  on-primary-fixed-variant: '#003dab'
  secondary-fixed: '#85f8c4'
  secondary-fixed-dim: '#68dba9'
  on-secondary-fixed: '#002114'
  on-secondary-fixed-variant: '#005137'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9ff'
  on-background: '#121c28'
  surface-variant: '#d9e3f4'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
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
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-padding: 20px
  stack-gap: 16px
  element-gap: 8px
  section-margin: 32px
---

## Brand & Style

The design system is built on the pillars of **trust, growth, and accessibility**. It serves parents making high-stakes decisions, requiring an interface that feels both authoritative and nurturing.

The visual style is **Corporate / Modern** with a humanist touch. It avoids cold, clinical aesthetics in favor of a "soft professional" look—utilizing generous whitespace, subtle depth, and clear information hierarchy. The emotional goal is to reduce cognitive load while providing a sense of optimism about a child's educational future. 

Key attributes include:
- **Clarity:** Uncluttered layouts that prioritize data legibility.
- **Warmth:** Softened edges and organic color accents that represent growth.
- **Reliability:** Systematic alignment and traditional typographic foundations.

## Colors

The palette is designed to balance professional stability with the vibrancy of a learning environment.

- **Primary (Trustworthy Blue):** Used for navigation, primary actions, and branding. It signals institutional strength and reliability.
- **Secondary (Growth Green):** Used for positive indicators, school ratings, and high-performance metrics. It symbolizes development and success.
- **Tertiary (Warm Amber):** Reserved for highlights, ratings, and saved "favorite" states to provide a warm, approachable contrast.
- **Neutrals:** A range of "Slate" grays is used for text and borders to maintain high legibility without the harshness of pure black. Backgrounds utilize very soft off-whites to reduce eye strain during long research sessions.

## Typography

Typography is optimized for the density of school data. 

**Plus Jakarta Sans** is used for headings to provide a friendly, modern, and open feel. Its geometric yet soft terminals make school names and section titles feel welcoming.

**Inter** is the workhorse for body copy and data. It provides exceptional legibility at small sizes, which is critical for school comparison lists, facility descriptions, and address details.

- Use **display-lg** for main dashboard greetings.
- Use **headline-sm** for school names in list views.
- Use **label-md** for metadata like "K-12" or "Public/Private" tags.
- Maintain a strict vertical rhythm to ensure complex data tables remain scannable.

## Layout & Spacing

This design system utilizes a **Fluid Grid** for mobile, optimized for a single-column experience with occasional side-scrolling cards for horizontal data sets (like photo galleries).

- **Margins:** A standard 20px horizontal margin ensures content doesn't feel cramped against device edges.
- **Rhythm:** An 8px base unit drives all spacing. Elements within a card use 8px spacing, while the cards themselves are separated by 16px.
- **Density:** Provide "breathable" space around school ratings and call-to-action buttons to prevent accidental taps.
- **Mobile-First:** Ensure all touch targets are at least 44px in height.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and **Ambient Shadows**.

- **Level 0 (Background):** Soft gray (#F9FAFB).
- **Level 1 (Cards):** White surfaces with a very subtle, diffused shadow (0px 4px 12px rgba(0,0,0,0.05)). This elevates school cards from the background.
- **Level 2 (Active/Modals):** Slightly more pronounced shadows to indicate focus or interactivity.

Avoid heavy borders; instead, use 1px subtle strokes in a light gray (#E5E7EB) to define boundaries between data points within a card.

## Shapes

The shape language is **Rounded**, reflecting a child-friendly but professional environment.

- **Primary Containers:** 8px (0.5rem) corner radius for most cards and input fields.
- **Action Buttons:** 12px (0.75rem) to make them feel distinct and tactile.
- **Tags/Chips:** Fully rounded (pill-shaped) to distinguish them from interactive buttons.
- **Images:** School hero images should use a consistent 12px radius to soften the visual impact.

## Components

### Buttons
- **Primary:** Solid Primary Blue with white text. High emphasis.
- **Secondary:** Light blue tint background with Primary Blue text. Low emphasis.
- **Icon Buttons:** Used for "Heart" (save) or "Compare" features.

### School Cards
The central component of the system.
- Top section: High-resolution school image.
- Content: School name (Headline-sm), Location (Body-sm), and a Secondary-colored badge for the Rating (e.g., "9/10").
- Footer: Brief chips for key facilities (e.g., "STEM", "Arts", "Sports").

### Rating Badges
Use a circular or pill-shaped container. Use **Secondary Green** for ratings 8-10, **Tertiary Amber** for 5-7, and a neutral gray for others.

### Input Fields
Clean, outlined boxes with clear labels. Use a blue 2px focus ring to indicate active state. Search bars should include a leading magnifying glass icon for immediate recognition.

### Lists
Use "Divided Lists" for school facility details. Each item should have a small icon on the left to facilitate quick scanning without reading full text.