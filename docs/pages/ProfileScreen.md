# Profile Screen (`ProfileScreen.tsx`)

**Route:** `'prof'` (4th primary tab in `BottomNav`)  
**Source:** [src/screens/ProfileScreen.tsx](../../src/screens/ProfileScreen.tsx)  
**Related Modals:** `EditProfileModal`, `SettingsModal`, `SelectCampusModal`  
**BottomNav:** Visible (`Profile` avatar ring highlighted)

---

## 1. Main Profile Screen Layout & Cards

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Scroll Container | `flex: 1`, `#FAF9FE`; `paddingBottom: 112px + insets.bottom` | — | — |
| Hero Photo Backdrop (`heroZone`, `heroPhotoBg`, `heroOverlay`) | `paddingTop: insets.top + 12px`, `paddingHorizontal: hPad`, `paddingBottom: 14px` | Full-bleed profile image (`photoUri` or default avatar) behind gradient scrim `rgba(23,9,54,0.58) → rgba(27,9,71,0.14) → rgba(59,24,140,0.68) → #FAF9FE` | Smooth transition into light content; updates live when user uploads a custom photo |
| Top Pill Row (`heroTopRow`) | Left `camera-outline` photo picker `40px × 40px`; Right `settingsBtn` `40px × 40px` (`borderRadius: 20px`) | Centered frosted pill (`profileGlassPill`): `maxWidth: '68%'`, `borderRadius: 999px`, `rgba(19,16,38,0.45)`, `paddingLeft: 6px`, `paddingRight: 16px`, `paddingVertical: 5px` | `StudentAvatar` `36px × 36px` + amber dot `11px × 11px`; uppercase name `13.5px` + `Age 20` `11px` |
| Open Photo Spacer (`monogramWrap`) | `height: 152px` | Transparent pass-through (`pointerEvents="none"`) | Reveals center portion of hero photo clearly |
| 3 Metric Cards Row (`metricsRow`, `metricCard`) | `flex: 1` each, `gap: 10px`, `paddingVertical: 14px`, `paddingHorizontal: 6px` | `borderRadius: 18px`, `rgba(255,255,255,0.96)`, `borderWidth: 1px` (`#E5DFF7`), `Shadows.card` | `metricIconCircle`: `36px × 36px` (`borderRadius: 18px`); Value `21px`; Labels `11.5px` (`Connections`, `Campus Rank`, `Aura Points`) |
| 3-Column Academic Strip (`academicStrip`) | `paddingVertical: 6px`, `paddingHorizontal: 4px`; dividers `1px × 36px` (`marginHorizontal: 10px`) | Left (`flex: 1.05`): `20px` year + `11.5px` level; Mid (`minWidth: 46px`): `13px` `CSE` / `11px` `Sem 6`; Right (`flex: 1.25`): `12.5px` degree | Separated cleanly above CTA row |
| `Edit Profile` & `Share Profile` Buttons (`ctaRow`) | `flex: 1` each, `height: 46px`, `gap: 10px` | `borderRadius: 14px`, `#FFFFFF`, `borderWidth: 1px` (`#DDD6FE`), `Shadows.pill` | `16px` indigo icons + `14px` bold text |
| Unified Campus Details Card (`detailsCard`) | `paddingHorizontal: 18px`, `paddingTop: 18px`, `paddingBottom: 14px` | `borderRadius: 20px`, `#FFFFFF`, `borderWidth: 1px` (`#E5DFF7`), `Shadows.card` | Header `paddingBottom: 16px` (`school-outline` `20px` + uppercase campus `16px`), opens `SelectCampusModal` |
| Detail Fields (`DEGREE`, `STATUS`, `RELATIONSHIP STATUS`, `INTERESTED IN`) | Each `detailField` `paddingVertical: 11px`, `gap: 5px`; `1px` dividers (`#ECE9F5`) | Label `11px` (`letterSpacing: 0.9px`); Value `15px` (`lineHeight: 20px`) | Status amber dot `8px × 8px`; interest pills `borderRadius: 999px`, `#EDE9FE`, `paddingHorizontal: 10px`, `paddingVertical: 4px` |

---

## 2. Profile Modals (`EditProfileModal.tsx` & `SettingsModal.tsx`)

### `EditProfileModal.tsx` (`maxWidth: 520px`, `#FAF9FE`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Modal Header | `paddingHorizontal: 16px`, `paddingBottom: 12px` | `#FFFFFF`, `borderBottomWidth: 1px` (`#EAE7F2`) | Back button `38px × 38px` (`borderRadius: 19px`) |
| Avatar & Camera Badge | Centered avatar + `cameraBadge` `30px × 30px` (`borderRadius: 15px`, `#3B198C`, `borderWidth: 2.5px`) | Supports photo URL/file change on web & mobile | `photoHint`: `12.5px` |
| Inputs & Selectors (`inputBox`, `selectBox`) | `height: 46px`, `paddingHorizontal: 14px`, `gap: 6px` | `borderRadius: 12px`, `#FFFFFF`, `borderWidth: 1px` (`#E5E7EB`) | Dropdown list `borderRadius: 12px`, `#DDD6FE` |
| Interest Chips & Bio | `interestChip`: `borderRadius: 12px`, `paddingHorizontal: 14px`, `paddingVertical: 10px` (`gap: 9px`); `bioInput`: `minHeight: 82px` (`borderRadius: 12px`) | Selected chip `#EDE9FE`, `#3B198C` border | Up to 3 interests; synced live back to `detailsCard` |
| `Save Changes` CTA Button | `height: 48px`, `marginTop: 8px`, `gap: 8px` | `borderRadius: 14px`, gradient CTA, `Shadows.card` | Label `15px` white bold |

### `SettingsModal.tsx` (`maxWidth: 520px`, `#FAF9FE`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Modal Header & Search | Header `38px × 38px` back button; `searchBox`: `height: 44px`, `paddingHorizontal: 13px`, `borderRadius: 12px` | `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), `Shadows.pill` | Filters all settings sections live |
| Grouped Section Card (`groupCard`) | `rowBtn`: `paddingHorizontal: 15px`, `paddingVertical: 15px`, `gap: 12px` | `borderRadius: 16px`, `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), `Shadows.pill` | Hairline `1px` dividers (`#F3F1F9`) between items |
| `Logout` & Confirm Card | `logoutBtn`: `height: 48px`, `borderRadius: 14px` (`#FEE2E2` fill, `#FECACA` border); Confirm card `borderRadius: 16px`, `padding: 14px` | `#DC2626` destructive text & button | `Confirm Logout` signs out back to `WelcomeScreen` (`'welcome'`) |
