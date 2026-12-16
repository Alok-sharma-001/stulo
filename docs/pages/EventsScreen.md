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
| Deep Indigo Hero Header & Search Bar | `paddingTop: insets.top + 16px`, `paddingBottom: 14px` (`pageh` `paddingHorizontal: hPad`, `paddingBottom: 10px`, `gap: 12px`) | `borderBottomLeftRadius: 24px`, `borderBottomRightRadius: 24px`, gradient `#170936 → #24105B → #3A168B`, `Shadows.card` | Back button `40px × 40px` (`borderRadius: 20px`); Title `25px`; Search bar `height: 44px`, `borderRadius: 14px`, `#FFFFFF` |
| Sticky Filter Bar (`stk`) | `paddingBottom: 12px` | `rgba(255,255,255,0.98)`, `borderBottomWidth: 1px` (`#EAE7F2`), shadow radius `10px` | Sticks beneath status bar on scroll |
| Event Type Pills Row (`tpill`) | `paddingHorizontal: hPad`, `paddingTop: 12px`, `gap: 8px`; pill `height: 38px`, `paddingLeft: 8px`, `paddingRight: 14px`, `gap: 7px` | `borderRadius: 19px`, `#FFFFFF` + `#D8DCE6` border; Active: `#F5F3FF` fill + `1.5px` `#4532A9` border | `24px × 24px` icon badge (`#F3F4F6` / `#EDE9FE` active) + `13px` label |
| Secondary Filter Chips (`fp`) | `paddingHorizontal: hPad`, `paddingTop: 10px`, `gap: 8px`; pill `height: 35px`, `paddingHorizontal: 13px`, `gap: 6px` | `borderRadius: 18px`, `#FFFFFF` + `#D8DCE6` border; Active: `#F5F3FF` fill + `1.5px` `#4532A9` border | Active count badge `minWidth: 18px`, `height: 18px`, `borderRadius: 9px` (`#3B198C`) |
| Split-Pane `All Filters` Sheet (`EventsFilterSheet`) | Sheet `height: 72%` (`maxHeight: 82%`); Left rail `width: 38%` (`maxWidth: 152px`); Footer `Clear All` + `Show Result` (`height: 46px`, `borderRadius: 23px`) | Top radius `24px`; Right pane `#F8F7FC`; Option pills `height: 38px`, `borderRadius: 19px` (`#4532A9` active outline) | 8 filter tabs (`Quick Filters`, `Status`, `Event Type`, `Payment`, `Team Size`, `Locations`, `Categories`, `Sort By`) |
| Responsive 2-Column Showcase Grid | `marginTop: 16px`, `paddingHorizontal: hPad`, `gap: 12px` (`10px` compact) | Flex-wrap grid using `EventShowcaseCard` | Card width = `twoColCardWidth` (`169px` @ `390px`, 3 cols on tablet) |
| Grid Showcase Card (`EventShowcaseCard`) | Width `twoColCardWidth`; poster height `round(width * 0.98)` (`166px` @ `390px`) | `borderRadius: 16px`, `padding: 9px` overlay, `Shadows.card` | Save heart button `28px × 28px`; meta star circle `15px × 15px` |
