# Welcome Screen (`WelcomeScreen.tsx`)

**Route:** `'welcome'` (initial entry route & post-logout destination)  
**Source:** [src/screens/WelcomeScreen.tsx](../../src/screens/WelcomeScreen.tsx), [src/components/StuloWordmark.tsx](../../src/components/StuloWordmark.tsx)  
**BottomNav:** Hidden

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Gradient Container | `flex: 1`, `paddingTop: insets.top + 16px`, `paddingBottom: max(insets.bottom, 24px)`, `paddingHorizontal: hPad` (`16px` / `20px`) | LinearGradient `#12072E` → `#190B3D` → `#24105B` | Full-viewport onboarding hero |
| Bottom Ambient Glow | `width: 420px`, `height: 420px`, `bottom: -140px` | `borderRadius: 210px`, `rgba(91, 33, 182, 0.16)` | Background atmospheric circle |
| Outer Pulsing Orb | `width: 286px`, `height: 286px` | `borderRadius: 143px`, `borderWidth: 1px`, `rgba(124, 58, 237, 0.14)` | Animates scale `0.985 → 1.03` (`2800ms`) |
| Inner Orb Glow | `width: 216px`, `height: 216px` | `borderRadius: 108px`, `rgba(139, 92, 246, 0.11)` | Centered inside `outerOrb` |
| Orbit Sparkle Dots (×6) | `8px × 8px` each | `borderRadius: 4px`, `opacity: 0.72–0.78` | Positioned around `outerOrb` perimeter |
| `StuloWordmark` SVG | `width: 186px`, `height: 66px` | White (`#FFFFFF`) vector script path | `viewBox="0 0 212 74"` |
| `Get Started` CTA Card | `width: 100%`, `height: 54px` | `borderRadius: 16px`, gradient `#8B5CF6 → #7C3AED → #6D28D9` | Text `16.5px` (`Fonts.displayBold`) |
| `Already have an account? Log in` Row | `marginTop: 18px`, `paddingVertical: 6px` | Inline row | Text `14.5px` |
| Legal Footer | `marginTop: 16px`, `paddingHorizontal: 12px` | Centered caption `12.5px`, `lineHeight: 19px` | Clickable underlined links |
| Terms / Privacy Dialog Card | `width: 100%` (inside `padding: 22px` backdrop) | `borderRadius: 20px`, `padding: 18px`, `borderWidth: 1px` (`#E5DFF7`), `#FFFFFF` | Close button `30px × 30px`, `borderRadius: 15px` |
