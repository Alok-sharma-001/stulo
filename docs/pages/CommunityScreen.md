# Community Screen (`CommunityScreen.tsx`)

**Route:** `'comm'` (2nd primary tab in `BottomNav`)  
**Source:** [src/screens/CommunityScreen.tsx](../../src/screens/CommunityScreen.tsx)  
**Related Components:** `AuraRankBanner`, `AuraLeaderboard`, `StudentFilterSheet`, `StudentAvatar`  
**BottomNav:** Visible (`Community` tab active)

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Container | `flex: 1`, `#FFFFFF`; `paddingTop: insets.top + 14px`, `paddingBottom: 112px + insets.bottom` | Clean light community canvas | Three tabs: `Discover`, `My Network`, `Requests` |
| Header Row & `Refer` Button | `paddingHorizontal: hPad`, `gap: 12px`; `referPillBtn`: `height: 40px`, `paddingHorizontal: 16px` | `h1`: `27px`; `referPillBtn`: `borderRadius: 12px`, `#3B198C`, `Shadows.pill` | Navigates to `'referral'` |
| Segmented Tabs Bar (`tabsRow`) | `marginHorizontal: hPad`, `height: 42px`, `marginTop: 16px`, `padding: 3px` | `borderRadius: 21px`, `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), `Shadows.pill` | Active tab `borderRadius: 18px`, `#EDE9FE` |

### `Discover` Pane Cards

| Card / Component | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Top Aura Tiles (`auraTile`) | `width: 78px`, `height: 94px`, `gap: 10px`, `paddingBottom: 6px`, `paddingHorizontal: 6px` | `borderRadius: 16px`, `borderWidth: 2px` (`#D97706`, `#64748B`, etc.), bottom scrim `height: 38px` | Top-left rank badge `19px × 19px` (`borderRadius: 6px`); score pill `height: 20px`, `borderRadius: 10px` |
| `AuraRankBanner` Card (`AuraRankBanner.tsx`) | `paddingVertical: 13px`, `paddingHorizontal: 14px`, `marginTop: 14px` | `borderRadius: 18px`, deep purple gradient SVG backdrop, `Shadows.card` | Left/Right mascots `50×60` & `52×60`; frosted tip pills `height: 22px`, `borderRadius: 6px`; CTA `height: 28px`, `borderRadius: 14px` |
| Suggested Profile Strip Cards (`profileStripCard`) | Width `suggestedWidth`: `min(316px, max(276px, avail - 36px))` (`314px` @ `390px`), `padding: 16px`, `gap: 12px` | `borderRadius: 22px`, `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), `Shadows.card`; top-right corner accent circle `108px × 108px` (`#F3EEFF`) | `74px` gold-ring `StudentAvatar` (`60px`), verified check `16px`, `Aura` (`#FEF3C7`) & `Top` (`#EDE9FE`) badges, `#F6F4FB` mutual bar (`22px` stacked avatars), `Connect` pill (`height: 42px`, `borderRadius: 21px`, `#3B198C`) + `42px` Chat circle |
| `Refer Friends & Earn Aura` Wavy Card (`referralWaveOuter`) | `minHeight: 114px`, `paddingVertical: 18px`, `paddingLeft: 16px`, `paddingRight: 12px`, `gap: 10px` | Scalloped top & bottom SVG path (`viewBox 0 0 360 116`) filled with `#1E0C47 → #35177C → #4D21B0` gradient | Checklist bullets (`+1 Aura / Friend`, `Code: XJ9GJB`) + right framed thumbnail `82px × 78px` (`borderRadius: 14px`) |
| Student Search Bar (`allSearchInput`) | `width: 100%`, `height: 44px`, `paddingHorizontal: 14px` | `borderRadius: 12px`, `borderWidth: 1px` (`#E5E7EB`), `#FFFFFF` | Text `13.5px` |
| All Students List Card (`studentsListCard`) | `marginTop: 12px`, row padding `14px × 12px`, `gap: 12px` | `borderRadius: 16px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF` | Row action `Connect` button: `height: 34px`, `paddingHorizontal: 15px`, `borderRadius: 17px` |

### `My Network`, `Requests` & Leaderboard Modal

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Network Summary Card (`networkSummaryCard`) | `padding: 16px`, `gap: 12px` | `borderRadius: 16px`, `#EDE9FE` background | Count `24px`; `requestsChipBtn`: `height: 34px`, `borderRadius: 17px` |
| Requests Switch & Request Card (`reqSwitchRow`, `reqCard`) | Switch `height: 42px` (`borderRadius: 21px`); Request card `padding: 14px`, `gap: 12px` | `reqCard`: `borderRadius: 16px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF` | Avatar `42px × 42px`; `Accept`/`Decline` buttons `height: 36px` (`gap: 10px`) |
| `AuraLeaderboard` Modal Card (`AuraLeaderboard.tsx`) | `padding: 16px`, `maxHeight: '88%'`, list `maxHeight: 290px` | `borderRadius: 22px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF`, `Shadows.card` | Switch `height: 40px`; rows `12px × 10px`; rank box `24px × 24px`; `youCard`: `borderRadius: 14px`, `#EDE9FE` |
