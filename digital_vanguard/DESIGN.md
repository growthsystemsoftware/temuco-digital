---
name: Digital Vanguard
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#43474e'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#74777f'
  outline-variant: '#c4c6cf'
  surface-tint: '#455f88'
  primary: '#002045'
  on-primary: '#ffffff'
  primary-container: '#1a365d'
  on-primary-container: '#86a0cd'
  inverse-primary: '#adc7f7'
  secondary: '#0061a5'
  on-secondary: '#ffffff'
  secondary-container: '#66affe'
  on-secondary-container: '#004172'
  tertiary: '#00270c'
  on-tertiary: '#ffffff'
  tertiary-container: '#003f18'
  on-tertiary-container: '#00b754'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#adc7f7'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#2d476f'
  secondary-fixed: '#d2e4ff'
  secondary-fixed-dim: '#9fcaff'
  on-secondary-fixed: '#001d37'
  on-secondary-fixed-variant: '#00497e'
  tertiary-fixed: '#66ff8e'
  tertiary-fixed-dim: '#3de273'
  on-tertiary-fixed: '#002109'
  on-tertiary-fixed-variant: '#005322'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '900'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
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
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.02em
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
  section-padding: 80px
---

## Brand & Style
The design system transitions from a traditional editorial feel to a high-end digital ecosystem that blends media authority with marketplace efficiency. The personality is precise, forward-thinking, and premium. 

The aesthetic is **Modern Glassmorphism** layered over a **Minimalist** foundation. It prioritizes clarity through generous whitespace and a sophisticated "surface-on-surface" architecture. By utilizing translucent layers and background blurs, the UI feels lightweight and fast, moving away from heavy containers toward a fluid, airy experience that emphasizes content and commerce equally.

## Colors
The palette is anchored by the legacy brand colors but recontextualized for a digital-first interface. 

- **Primary (#1a365d):** Reserved for high-level branding and deep contrast text.
- **Secondary (#3182CE):** Used for primary actions, links, and active states.
- **Tertiary (#25D366):** Used sparingly for success states, marketplace "buy" signals, and live indicators.
- **Neutrals:** A range of cool-toned slates ensures the interface feels modern rather than "classic paper." 

Layering is achieved through varying degrees of neutral saturation rather than borders, creating a cohesive, unified surface.

## Typography
The system utilizes **Inter** exclusively to achieve a clean, systematic look. 

- **Headlines:** Use Black (900) or ExtraBold (800) weights with tight letter spacing for a "news flash" impact that feels contemporary.
- **Body:** Uses Light (300) and Regular (400) weights. Line height is intentionally generous (1.6x) to increase readability and contribute to the "airy" feel.
- **Hierarchy:** Contrast is created through weight rather than just size. Heavy headlines paired with light, spacious body text define the premium media aesthetic.

## Layout & Spacing
The layout follows a **Fluid Grid** model with high-density margins. 

- **Grid:** 12-column system for desktop, 4-column for mobile.
- **Whitespace:** Emphasize "vertical breathing room." Section transitions should use large padding values (80px+) to prevent the marketplace elements from feeling cluttered.
- **Alignment:** Consistent 24px gutters provide a clear rhythmic vertical axis.
- **Mobile Reflow:** Content stacks vertically with reduced side margins (16px), but maintains vertical stack spacing to preserve the premium feel.

## Elevation & Depth
Depth is the core differentiator of this design system. It uses three distinct methods:

1.  **Tonal Layering:** The base background is white (#FFFFFF). Cards and secondary sections sit on `surface-low` (#F1F5F9).
2.  **Glassmorphism:** Navigation bars and floating action menus use a backdrop-filter (blur: 12px) with a semi-transparent white fill (80% opacity) and a subtle 1px white stroke.
3.  **Subtle Shadows:** Shadows are extremely diffused. 
    - *Low Elevation:* 0 4px 20px rgba(0,0,0, 0.04)
    - *High Elevation (Floating):* 0 12px 40px rgba(0,0,0, 0.08)
    
Avoid solid borders; use shadows and color shifts to define boundaries.

## Shapes
Following the **ROUND_TWELVE** philosophy, the system uses a standard 12px (0.75rem) base radius for buttons and small elements. 

- **Cards:** 16px (1rem) for a softer, more approachable marketplace feel.
- **Inner Elements:** Nested elements (like images inside cards) should have a slightly smaller radius (8px) to maintain visual nesting harmony.
- **Pills:** Search bars and tags may use full 100px rounding for distinct shape contrast against rectangular cards.

## Components
- **Buttons:** Primary buttons use the brand blue (#3182CE) with white text and a 12px corner radius. No borders. Secondary buttons use a subtle glass effect or a light grey fill.
- **Cards:** Borderless. They utilize a white background and a "Low Elevation" shadow. Padding within cards should be at least 24px.
- **Navigation:** Fixed to the top with a glassmorphic blur and a thin bottom stroke (1px white 40% opacity).
- **Input Fields:** 12px radius, light grey background (#F1F5F9), moving to a blue stroke (#3182CE) only on focus.
- **Chips/Badges:** Small, 100px rounded "pill" shapes. Use the green (#25D366) for marketplace "In Stock" or "New" indicators.
- **Lists:** Clean separation using whitespace rather than dividers where possible. If dividers are necessary, use a subtle 1px line in #E2E8F0.