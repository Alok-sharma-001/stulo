# My Registrations (Tickets) Screen (`TicketsScreen.tsx`)

**Route:** `'tix'` (opened from Calendar/Registrations icon in `HomeScreen` header)  
**Source:** [src/screens/TicketsScreen.tsx](../../src/screens/TicketsScreen.tsx)  
**Related Components:** `CollegeSheet` (`FilterSheets.tsx`), `EmptyState`  
**BottomNav:** Visible (`Home` tab highlighted)

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root & Scroll Container | `flex: 1`, `#FFFFFF`; scroll `paddingBottom: 116px + insets.bottom` | Full vertical stack | — |
| Deep Indigo Hero Header | `paddingTop: insets.top + 16px`, `paddingBottom: 18px`, `paddingHorizontal: 20px` | `borderBottomLeftRadius: 28px`, `borderBottomRightRadius: 28px`, gradient `#170936 → #24105B → #3A168B`, `Shadows.card` | Back button `40px × 40px` (`borderRadius: 20px`) |
| Header Title & Subtitle | `gap: 12px` from back button | Title `25px` (`lineHeight: 30px`); Subtitle `13px` (`#D8CCFF`, `marginTop: 2px`) | Displays pass count |
| Campus + Status Filter Bar (`crow`) | `paddingTop: 16px`, `paddingHorizontal: hPad`, `gap: 8px` | Horizontal row | Combines `cpill` and horizontal status chips |
| Campus Dropdown Pill (`cpill`) | `height: 38px`, `maxWidth: round(contentWidth * 0.44)` (`170px` base), `paddingHorizontal: 12px`, `gap: 6px` | `borderRadius: 19px`, `borderWidth: 1.5px` (`#B097D0`), `#FFFFFF` | Opens `CollegeSheet` modal |
| Status Filter Chips (`All`, `Upcoming`, `Past`) | `height: 38px`, `paddingHorizontal: 16px`, `gap: 8px` | `borderRadius: 19px`, active gradient `#4532A9 → #8135AF` | `13px` text |
| Ticket Pass Card (`tkp`) | `marginHorizontal: 20px`, `marginBottom: 14px` | `borderRadius: 22px`, `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), indigo shadow radius `12px` | Past tickets render at `opacity: 0.78` |
| Ticket Upper Details (`top`) | `padding: 16px`, `gap: 14px` | Event thumbnail `78px × 78px` (`borderRadius: 16px`); category pill `height: 22px`, `borderRadius: 11px` | Title `16px`; meta rows `12px` (`12px` icons) |
| Ticket Lower QR Stub (`bot`) | `paddingVertical: 12px`, `paddingHorizontal: 16px` | `borderTopWidth: 1.5px` dashed (`#EAE7F2`), `#FAFBFD` background | Left/Right semicircular notches `18px × 18px` (`top: -9px`, `left/right: -10px`) |
| Entry Pass Number & Status | `CircleIcon` `36px × 36px`; `okPill` `height: 26px`, `paddingHorizontal: 10px`, `borderRadius: 13px` | Pass `#` `16px` tabular bold; status pill `#DCFCE7` (`Confirmed`) or `#F4F2FA` (`Attended`) | Clicking card opens `EventDetailScreen` |
