# Referral Screen (`ReferralScreen.tsx`)

**Route:** `'referral'` (opened from `Refer` button or `Refer & Earn Merch` card in `CommunityScreen`)  
**Source:** [src/screens/ReferralScreen.tsx](../../src/screens/ReferralScreen.tsx), [assets/images/refer-earn-hero.jpg](../../assets/images/refer-earn-hero.jpg)  
**BottomNav:** Hidden (replaced by fixed WhatsApp & Share bar)

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Container | `flex: 1`, `backgroundColor: #F7F6FC` | Scroll `paddingBottom: 112px + insets.bottom` | Two tabs: `How to Win` & `My Referrals` |
| Top Hero Header Wrapper (`heroWrap`) | `width: 100%`, `paddingTop: max(insets.top, 12px)` inside overlay bar | `borderBottomLeftRadius: 24px`, `borderBottomRightRadius: 24px`, gradient `#5726DC → #4A20CE → #3D19BA` | Top controls sit cleanly above illustration |
| Floating Bar (`overlayBar`, `backCircle`, `topSegmentWrap`) | `paddingHorizontal: hPad`, `paddingBottom: 6px`, `gap: 10px`; `backCircle`: `40px × 40px`; `topSegmentWrap`: `flex: 1`, `height: 40px`, `padding: 3px` | `backCircle`: `borderRadius: 20px`, `#FFFFFF`; `topSegmentWrap`: `borderRadius: 20px`, `rgba(255,255,255,0.92)`; active pill `#431C97` (`borderRadius: 17px`) | `Shadows.pill` |
| Hero Artwork (`heroImgBox`, `heroImg`) | `width: 100%`, `height: 152px`, `paddingHorizontal: 16px`, `marginTop: 4px` | `resizeMode="contain"`, `borderRadius: 14px` | Compact scaled illustration so merch headline & steps fit cleanly above the fold |

### `How to Win` Tab Cards

| Card / Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Merch Eyebrow Badge (`merchBadge`) | `paddingHorizontal: 12px`, `paddingVertical: 5px` | `borderRadius: 999px`, `#131026` fill | Text `10px`, `letterSpacing: 0.9px`, `STULO OFFICIAL MERCH` |
| Headline & Subtitle | `headline` `marginTop: 10px`; `subheadline` `marginTop: 6px` | Title `28px` (`lineHeight: 33px`); Subtitle `13.5px` (`lineHeight: 19px`) | `Share. Join. Earn.` |
| 3-Step Flow Card (`stepsCard`) | `marginTop: 18px`, `padding: 18px` | `borderRadius: 20px`, `#FFFFFF`, `borderWidth: 1px` (`#F3F1F9`), `Shadows.card` | Left step circle `28px × 28px` (`borderRadius: 14px`) connected by vertical dashed line (`borderLeftWidth: 1.5px`, `minHeight: 18px`); gap below step `18px` |
| Referral Code Card (`codeCard`) | `marginTop: 16px`, `paddingHorizontal: 20px`, `paddingVertical: 18px`, `gap: 12px` | `borderRadius: 20px`, gradient `#1E0C47 → #2F156C → #481DA5`, `Shadows.card` | Code `25px` (`letterSpacing: 4.5px`, `#FDE68A`); white `Copy` pill `paddingHorizontal: 15px`, `paddingVertical: 10px`, `borderRadius: 999px` |
| Yellow Bonus Card (`bonusCard`) | `marginTop: 12px`, `paddingHorizontal: 18px`, `paddingVertical: 15px`, `gap: 12px` | `borderRadius: 18px`, `#FEF0B2` fill, `borderWidth: 1px` (`#FDE68A`) | Right dark pill `+1 per friend`: `borderRadius: 999px`, `paddingHorizontal: 14px`, `paddingVertical: 7px` |

### `My Referrals` Tab Cards & Sticky Bottom Bar

| Card / Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Summary Stats Card (`statsCard`) | `paddingVertical: 15px` | `borderRadius: 18px`, `#FFFFFF`, `borderWidth: 1px` (`#F3F1F9`), `Shadows.card` | 3 equal cells separated by `1px × 30px` dividers (`Joined`, `Aura Earned`, `Pending`) |
| Quick Code Bar (`quickCodeBar`) | `marginTop: 12px`, `paddingHorizontal: 16px`, `paddingVertical: 12px` | `borderRadius: 16px`, `#FFFFFF`, `borderWidth: 1px` (`#F3F1F9`) | `Copy` button `#EDE9FE` (`borderRadius: 999px`) |
| Invited Peers List Card (`referralsCard`) | Row `paddingHorizontal: 14px`, `paddingVertical: 13px`, `gap: 12px` | `borderRadius: 18px`, `#FFFFFF`, `borderWidth: 1px` (`#F3F1F9`), `Shadows.card` | `StudentAvatar` `42px × 42px`; status pill `#DCFCE7` (`+1 Aura`) or `#FEF3C7` (`Pending`) |
| Sticky Bottom Bar (`bottomBar`) | `paddingTop: 12px`, `paddingHorizontal: hPad`, `paddingBottom: max(insets.bottom, 14px)`, `gap: 10px` | `#FFFFFF`, `borderTopWidth: 1px` (`#F3F1F9`) | `Invite on WhatsApp`: `flex: 1`, `height: 48px`, `borderRadius: 24px`, `#1CA856`; Share button: `48px × 48px`, `borderRadius: 24px` |
