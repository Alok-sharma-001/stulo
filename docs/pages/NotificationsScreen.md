# Notifications Screen (`NotificationsScreen.tsx`)

**Route:** `'notif'` (opened from Bell icon in `HomeScreen` header)  
**Source:** [src/screens/NotificationsScreen.tsx](../../src/screens/NotificationsScreen.tsx)  
**BottomNav:** Visible (`Home` tab highlighted)

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Container | `flex: 1`, `backgroundColor: #FFFFFF` | Full-height vertical feed | Scroll `paddingBottom: 96px + insets.bottom` |
| Deep Indigo Top Header | `paddingTop: max(insets.top, 14px)`, `paddingBottom: 15px`, `paddingHorizontal: 16px` | Gradient `#170936 → #24105B → #3A168B` | Centered `18px` bold title |
| Header Left/Right Buttons | `36px × 36px` (`borderRadius: 18px`) | Left: Back arrow (`21px`); Right: Mark-all-read `checkmark-done-outline` (`20px`) when unread > 0 | Balanced `36px` spacer when all read |
| Notification Row Item (`row`) | `width: 100%`, `paddingHorizontal: 18px`, `paddingVertical: 15px`, `gap: 14px` | Read: `#FFFFFF`; Unread: `#F8F6FF`; Pressed: `#F3F0FC` | Separated by `1px` hairline divider (`#F3F1F9`) |
| Avatar Circle (`avatarWrap`) | `48px × 48px`, `marginTop: 2px` | `borderRadius: 24px`, `overflow: 'hidden'` | Supports portrait `Image` or colored initial circle (`20px` white glyph) |
| Title + Unread Dot Row | `gap: 8px` | Title `15.5px` (`lineHeight: 20px`); `unreadDot`: `7px × 7px`, `borderRadius: 3.5px` (`#4532A9`) | `body` (`13.5px`, `lineHeight: 19px`, `marginTop: 3px`); `date` (`12px`, `marginTop: 5px`) |
| Empty State Wrapper | `paddingTop: 48px`, `paddingHorizontal: 24px` | Shared `EmptyState` component | Shown when notifications array is empty |
