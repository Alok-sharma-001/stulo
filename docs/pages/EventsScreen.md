# Events Explore Screen (`EventsScreen.tsx`)

**Route:** `'events'` (opened via `Explore` link or Home category triggers)  
**Source:** [src/screens/EventsScreen.tsx](../../src/screens/EventsScreen.tsx), [src/components/EventShowcaseCard.tsx](../../src/components/EventShowcaseCard.tsx)  
**Related Components:** `EventsFilterSheet` (`FilterSheets.tsx`), `EmptyState`  
**BottomNav:** Visible (`Home` tab highlighted)

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root & Scroll Container | `flex: 1`, `#FFFFFF`; `stickyHeaderIndices={[1]}`, `paddingBottom: 116px + insets.bottom` | Full-height vertical scroll | — |
| Deep Indigo Hero Header | `paddingTop: insets.top + 16px`, `paddingBottom: 10px` (`pageh` `paddingHorizontal: 20px`, `paddingBottom: 8px`, `gap: 12px`) | `borderBottomLeftRadius: 24px`, `borderBottomRightRadius: 24px`, gradient `#170936 → #24105B → #3A168B`, `Shadows.card` | Back button `40px × 40px` (`borderRadius: 20px`); Title `25px` (`lineHeight: 30px`); Subtitle `13px` |
| Sticky Filter Bar (`stk`) | `paddingBottom: 12px` | `rgba(255,255,255,0.97)`, `borderBottomWidth: 1px` (`#EAE7F2`), shadow radius `10px` | Sticks beneath status bar on scroll |
| Event Type Pills Row (`tpill`) | `paddingHorizontal: 20px`, `paddingTop: 12px`, `gap: 8px`; pill `height: 40px`, `paddingHorizontal: 14px`, `gap: 7px` | `borderRadius: 20px`, active gradient `#4532A9 → #8135AF` | Emoji `16px` + label `13px` |
| Secondary Filter Chips (`fp`) | `paddingHorizontal: 20px`, `paddingTop: 10px`, `gap: 8px`; pill `height: 36px`, `paddingHorizontal: 13px`, `gap: 6px` | `borderRadius: 18px`, `#FFFFFF` (`rgba(176,151,208,0.16)` when active) | Active badge `minWidth: 18px`, `height: 18px`, `borderRadius: 9px` |
| Responsive 2-Column Showcase Grid | `marginTop: 16px`, `paddingHorizontal: hPad`, `gap: 12px` (`10px` compact) | Flex-wrap grid using `EventShowcaseCard` | Card width = `twoColCardWidth` (`169px` @ `390px`, 3 cols on tablet) |
| Grid Showcase Card (`EventShowcaseCard`) | Width `twoColCardWidth`; poster height `round(width * 0.98)` (`166px` @ `390px`) | `borderRadius: 16px`, `padding: 9px` overlay, `Shadows.card` | Save heart button `28px × 28px`; meta star circle `15px × 15px` |
