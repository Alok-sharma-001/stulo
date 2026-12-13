# Forgot Password Screen (`ForgotPasswordScreen.tsx`)

**Route:** `'forgot'` (opened from `AuthScreen` in `'login'` mode)  
**Source:** [src/screens/ForgotPasswordScreen.tsx](../../src/screens/ForgotPasswordScreen.tsx)  
**BottomNav:** Hidden

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Container | `flex: 1`, `backgroundColor: #F7F6FC` | `paddingTop: max(insets.top, 14px)`, `paddingBottom: max(insets.bottom, 28px)`, `paddingHorizontal: hPad` | Centered vertically |
| Top Back Circle Button | `42px × 42px` | `borderRadius: 21px`, `#FFFFFF`, `borderWidth: 1px` (`#E5DFF7`), `Shadows.pill` | `arrow-back` icon `20px` |
| Lock Icon Badge Card | `72px × 72px` | `borderRadius: 20px`, gradient `#24105B → #4532A9 → #6E23CE`, `Shadows.card` | Centered `30px` white icon |
| Screen Title & Subtitle | `marginTop: 22px` / `marginTop: 8px`, `maxWidth: 312px` | Title `27px` (`lineHeight: 33px`); Subtitle `14px` (`lineHeight: 20px`) | Centered |
| Form Wrapper | `width: 100%`, `marginTop: 28px` | `centerBlock` uses `paddingBottom: 36px` | Hosts email & verification states |
| Error Banner Card | `borderRadius: 12px`, `paddingHorizontal: 12px`, `paddingVertical: 10px`, `marginBottom: 14px` | `#FEE2E2` fill, `borderWidth: 1px` (`#FECACA`), `gap: 8px` | Validation feedback |
| `Email` & `Verification Code` Input Cards | `width: 100%`, `height: 50px`, `paddingHorizontal: 14px` | `borderRadius: 12px`, `#FFFFFF`, `borderWidth: 1px` (`#DDD6FE`) | Text `14.5px`, label `13.5px` (`marginBottom: 7px`) |
| `New Password` Input Card | `width: 100%`, `height: 50px`, `paddingLeft: 14px`, `paddingRight: 10px` | `borderRadius: 12px`, `#FFFFFF`, `borderWidth: 1px` (`#DDD6FE`) | Right eye toggle `34px × 34px` (`20px` icon) |
| Primary CTA (`Send Reset Code` / `Reset Password`) | `width: 100%`, `height: 52px`, `marginTop: 18px` | `borderRadius: 14px`, gradient `#7C3AED → #5B21B6 → #4532A9`, `Shadows.card` | Label `15.5px` (`Fonts.displayBold`) |
| `Resend code` Link | `marginTop: 14px`, `paddingVertical: 4px` | Text `13.5px` (`#3B198C`) | Verification step only |
| `← Back to login` Link Row | `marginTop: 22px`, `paddingVertical: 6px`, `gap: 6px` | `arrow-back` `14px` + text `14px` (`#6B7280`) | Returns to `'auth'` login mode |
