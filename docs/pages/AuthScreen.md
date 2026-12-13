# Auth Screen — Create Account & Log In (`AuthScreen.tsx`)

**Route:** `'auth'` (`initialMode: 'signup' | 'login'`)  
**Source:** [src/screens/AuthScreen.tsx](../../src/screens/AuthScreen.tsx), [src/components/StuloWordmark.tsx](../../src/components/StuloWordmark.tsx)  
**BottomNav:** Hidden

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Container | `flex: 1`, `backgroundColor: #F7F6FC` | `KeyboardAvoidingView` + `ScrollView` | `paddingBottom: max(insets.bottom, 28px)` |
| Top Indigo Hero Header Card | `width: 100%`, `paddingTop: max(insets.top, 14px)`, `paddingBottom: 24px`, `paddingHorizontal: hPad` | `borderBottomLeftRadius: 26px`, `borderBottomRightRadius: 26px`, gradient `#170936 → #24105B → #3A168B` | Houses back arrow, `StuloWordmark`, title & subtitle |
| Header Nav Row | `width: 100%`, balanced 3-slot row | Back button `36px × 36px`, `borderRadius: 18px`; right spacer `36px × 36px` | Centered `StuloWordmark` (`116px × 40px`) |
| Hero Title / Subtitle | `marginTop: 14px` / `marginTop: 4px` | Title `27px` (`lineHeight: 33px`); Subtitle `14px` (`lineHeight: 19px`) | Centered |
| `Continue with Google` Card | `width: 100%`, `height: 52px`, `gap: 11px` | `borderRadius: 14px`, `#FFFFFF`, `borderWidth: 1px` (`#DDD6FE`), `Shadows.pill` | `GoogleMark` `20px × 20px` + `15.5px` bold label |
| `OR` Divider Row | `marginVertical: 20px`, `gap: 12px` | `height: 1px` (`#E5E0F6`) hairlines | Center label `12.5px` |
| Error Banner Card | `borderRadius: 12px`, `paddingHorizontal: 12px`, `paddingVertical: 10px`, `marginBottom: 14px` | `#FEE2E2` fill, `borderWidth: 1px` (`#FECACA`), `gap: 8px` | Shown on validation errors |
| Input Field Cards (`Full Name *`, `Email *`, `Phone`) | `width: 100%`, `height: 50px`, `paddingHorizontal: 14px` | `borderRadius: 12px`, `#FFFFFF`, `borderWidth: 1px` (`#DDD6FE`) | Field stack `gap: 15px`, label-to-box `gap: 6px`, text `14.5px` |
| Password Input Card | `width: 100%`, `height: 50px`, `paddingLeft: 14px`, `paddingRight: 10px` | `borderRadius: 12px`, `#FFFFFF`, `borderWidth: 1px` (`#DDD6FE`) | Right eye toggle button `34px × 34px` (`20px` icon) |
| Live Password Checklist | `gap: 4px`, `marginTop: 2px`, `paddingLeft: 2px` | Row `gap: 7px`, text `12.5px` (`lineHeight: 17px`) | Sign-up mode only (3 rules) |
| `Forgot Password?` Link Row | `marginTop: 2px`, right-aligned | Text `13px` (`#3B198C`) | Log-in mode only |
| Primary CTA (`Sign Up` / `Log In`) | `width: 100%`, `height: 52px`, `marginTop: 22px` | `borderRadius: 14px`, gradient `#6E23CE → #4532A9 → #3B198C`, `Shadows.card` | Label `16px` (`Fonts.displayBold`) |
| Bottom Mode Toggle Row | `marginTop: 20px` | Centered flex row | Text `13.5px` |
