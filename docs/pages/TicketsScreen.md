# My Registrations Screen (`TicketsScreen.tsx`)

**Route:** `'tix'` (opened from Calendar/Registrations icon in `HomeScreen` header)  
**Source:** [src/screens/TicketsScreen.tsx](../../src/screens/TicketsScreen.tsx)  
**Related Components:** `EmptyState`  
**BottomNav:** Visible (`Home` tab highlighted)

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root & Scroll Container | `flex: 1`, `#FFFFFF`; scroll `paddingBottom: 116px + insets.bottom` | Full vertical stack | — |
| Deep Indigo Hero Header | `paddingTop: insets.top + 16px`, `paddingBottom: 18px`, `pageh` `paddingHorizontal: hPad`, `gap: 12px` | `borderBottomLeftRadius: 28px`, `borderBottomRightRadius: 28px`, gradient `#170936 → #24105B → #3A168B`, `Shadows.card` | Back button `40px × 40px` (`borderRadius: 20px`) |
| Header Title & Subtitle | `gap: 12px` from back button | Title `25px` (`lineHeight: 30px`); Subtitle `13px` (`#D8CCFF`, `marginTop: 2px`) | Shows active filtered registration count |
| Horizontal Filter Pills (`filterRow`, `filterPill`) | `paddingTop: 16px`, `paddingBottom: 4px`, `paddingHorizontal: hPad`, `gap: 10px` | Pill `height: 42px`, `paddingLeft: 10px`, `paddingRight: 15px`, `borderRadius: 21px`, `borderWidth: 1px` (`#E5E7EB`), `#FFFFFF`, `Shadows.pill` | `All`, `Upcoming`, `Past` (no Around Me button) |
| Filter Pill Icon Badge (`filterIconBadge`) | `26px × 26px` (`15px` Ionicon inside) | `borderRadius: 13px`, `#EEF2FF` (`#EDE9FE` active) | Active pill uses `#F5F3FF` + `#4532A9` border + `#3B198C` text |
| Registration Card (`tkp`) | `marginHorizontal: hPad`, `marginBottom: 14px` | `borderRadius: 22px`, `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), indigo shadow radius `12px` | Past items render at `opacity: 0.9` |
| Upper Thumbnail & Title (`top`) | `padding: 16px`, `paddingBottom: 14px`, `gap: 13px` | `art`: `72px × 72px` (`borderRadius: 16px`); Neutral category & `Closed` pills `height: 22px`, `borderRadius: 11px` (`#F3F4F6`, `#E5E7EB` border) | Order: Title (`16px`), Org subline (`12.5px`), Category/`Closed` capsules (`marginTop: 7px`); `ellipsis-vertical` `16px` |
| Details Section (`detailsSection`) | `marginHorizontal: 16px`, `paddingTop: 12px`, `paddingBottom: 14px`, `gap: 8px` | Top `1px` hairline divider (`#F3F1F9`) | Rows for `Deadline`, `Registered on`, `Registered by` (`15px` icons, `12.5px` text, `gap: 8px`) |
| Team Name Pill (`teamPill`) | `paddingHorizontal: 10px`, `paddingVertical: 5px`, `marginTop: 2px`, `gap: 6px` | `borderRadius: 10px`, `#F4F2FA` fill | Shown when `teamName` exists |
| Perforated Lower Stepper Footer (`bot`) | `paddingVertical: 12px`, `paddingHorizontal: 16px`, `gap: 10px` | `borderTopWidth: 1.5px` dashed (`#EAE7F2`), `#FAFBFD` background | Left/Right semicircular notches `18px × 18px` (`top: -9px`, `left/right: -10px`); **No Entry Pass / QR stub** |
| Registration Progress Stepper & Status | Step circles `20px × 20px` (`borderRadius: 10px`); dotted line `width: 66px`, `borderBottomWidth: 2px` (`#22C55E`) | Labels `10.5px` (`Registration Form`, `Team` / `Extended Form`, `gap: 16px`); Right status `✓ Completed` (`12px` `#16A34A`) | Tapping card opens `EventDetailScreen` |
