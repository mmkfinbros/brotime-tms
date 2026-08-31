---
name: Professional Timesheet Systems
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1b1b1d'
  surface-container: '#1f1f21'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353436'
  on-surface: '#e4e2e4'
  on-surface-variant: '#c6c6cd'
  inverse-surface: '#e4e2e4'
  inverse-on-surface: '#303032'
  outline: '#909097'
  outline-variant: '#45464d'
  surface-tint: '#bec6e0'
  primary: '#bec6e0'
  on-primary: '#283044'
  primary-container: '#0f172a'
  on-primary-container: '#798098'
  inverse-primary: '#565e74'
  secondary: '#7bd0ff'
  on-secondary: '#00354a'
  secondary-container: '#00a6e0'
  on-secondary-container: '#00374d'
  tertiary: '#b9c8de'
  on-tertiary: '#233143'
  tertiary-container: '#081828'
  on-tertiary-container: '#738296'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#d4e4fa'
  tertiary-fixed-dim: '#b9c8de'
  on-tertiary-fixed: '#0d1c2d'
  on-tertiary-fixed-variant: '#39485a'
  background: '#131315'
  on-background: '#e4e2e4'
  surface-variant: '#353436'
typography:
  display-lg:
    fontFamily: hankenGrotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: hankenGrotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: hankenGrotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: manrope
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
  data-mono:
    fontFamily: monospace
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
  label-caps:
    fontFamily: manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 32px
  table-cell-padding: 16px 24px
  stack-gap: 16px
  section-gap: 48px
  breakpoint-mobile: 600px
  breakpoint-tablet: 1024px
  max-content-width: 1440px
---

## Brand & Style

This design system is engineered for high-performance data management in professional services. The aesthetic is **Premium Corporate**, characterized by a sophisticated dark environment that reduces eye strain during prolonged periods of data entry. 

The personality is authoritative yet calm, prioritizing efficiency over flair. It utilizes a refined minimalism that relies on high-precision typography and generous internal padding to make complex tabular information legible and approachable. The goal is to evoke a sense of absolute reliability and technical precision, ensuring users feel their time and data are handled with rigorous accuracy.

## Colors

The palette is anchored by the seed color `#0F172A`, functioning as the primary surface color. The background is a deeper `#020617` to create natural depth without relying on heavy shadows. 

- **Primary & Secondary:** The core Slate palette provides a stable, professional foundation. Secondary Sky Blue is used sparingly for primary actions and active states to guide the eye.
- **Functional States:** Status indicators use high-chroma Emerald, Amber, and Red. In this dark context, these colors should be applied to text and subtle 10% opacity backgrounds (pills) to ensure high legibility against the dark surfaces.
- **Borders:** A consistent `#1E293B` border is used for structural definition, ensuring the UI remains crisp and "data-centric."

## Typography

The typography strategy separates structural headers from functional content. **Hanken Grotesk** provides a sharp, contemporary edge for page titles and section headers, giving the system its modern SaaS identity. 

**Manrope** is used for all body text and data entry points; its balanced proportions ensure clarity in high-density tables. For numerical data within timesheets, a monospace fallback is recommended to ensure columns align vertically for easier scanning of hours and totals. Label styles use increased letter spacing and uppercase styling to provide a clear distinction between data and metadata.

## Layout & Spacing

The system follows an 8px spacing rhythm. The layout philosophy uses a **Fixed Grid** on desktop (max-width 1440px) to maintain a controlled, professional environment that prevents data rows from becoming too long to read comfortably.

- **Grid:** A 12-column grid is used for dashboard modules.
- **Margins:** Generous 32px margins wrap the primary content area, providing "breathing room" that offsets the high information density.
- **Density:** Timesheet tables utilize "Sophisticated Density"—meaning vertical padding is never less than 16px to ensure the UI feels calm, but horizontal gutters are tight to keep related data points connected.
- **Responsive:** On tablet, the sidebar collapses into a rail. On mobile, tables reflow into "Card-style" views where each row becomes a standalone entity with clear status labels.

## Elevation & Depth

This design system uses **Tonal Layers** rather than heavy drop shadows to communicate hierarchy. In the dark mode environment, depth is achieved by lightening the surface color as it "moves closer" to the user.

- **Level 0 (Background):** `#020617` - The canvas.
- **Level 1 (Surfaces):** `#0F172A` - Cards, table headers, and sidebar.
- **Level 2 (Popovers/Modals):** `#1E293B` - Elevated elements use a slightly lighter fill and a subtle 1px border.
- **Shadows:** Only used for floating elements (dropdowns, tooltips). Use a highly diffused, 40% opacity black shadow with a 12px blur to prevent a "muddy" appearance against the dark primary color.

## Shapes

The shape language is disciplined and professional. A **Rounded (2)** setting is applied across the system, resulting in a 0.5rem (8px) base radius. This creates a modern feel that is friendlier than sharp corners but remains more serious than pill-shaped aesthetics.

- **Standard Elements:** Buttons, inputs, and cards use the 8px radius.
- **Large Containers:** Modals and large dashboard cards use a 1rem (16px) radius to soften the overall structure.
- **Small Elements:** Tooltips and status badges use a 0.25rem (4px) radius to maintain clarity at small scales.

## Components

### Buttons
Primary buttons use the Secondary Sky Blue (`#38BDF8`) with dark text for maximum contrast. Secondary buttons use a ghost style with the `#1E293B` border. All buttons have a fixed height of 40px for consistency.

### Input Fields
Inputs are dark-filled (`#020617`) with a 1px border. The focus state uses a 2px Sky Blue ring. Labels always sit above the input in the `label-caps` typography style.

### Timesheet Tables
The core component of the system. Headers are sticky and use a subtle top-border to separate them from the navigation. Rows feature a hover state that lightens the background to `#1E293B`. Statuses (Approved, Pending, Rejected) are displayed as low-contrast pills with colored text.

### Data Chips
Small, non-interactive tags used for project categories. These should use the Tertiary Slate color with a transparent background and a 1px border to keep them secondary to the primary status indicators.

### Progress Indicators
Used for "Hours Logged" vs "Target." Use a slim, 4px height bar. The track is the background color, and the fill is the Secondary Sky Blue. For overtime or exceeded targets, the fill color shifts to Amber.