# Messages & Chat Thread Screen (`MessagesScreen.tsx` & `ChatThreadView.tsx`)

**Route:** `'msg'` (3rd primary tab in `BottomNav`)  
**Source:** [src/screens/MessagesScreen.tsx](../../src/screens/MessagesScreen.tsx), [src/components/ChatThreadView.tsx](../../src/components/ChatThreadView.tsx)  
**BottomNav:** Visible on list view (`Messages` tab highlighted); hidden inside open chat threads

---

## 1. Messages Inbox View (`MessagesScreen.tsx`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Container & Body | `flex: 1`, `#FFFFFF`; `topHeaderZone` `paddingTop: insets.top + 14px`, `paddingBottom: 14px`, `paddingHorizontal: hPad`; `whiteSheet` `paddingBottom: 112px + insets.bottom` | Clean pure white layout throughout | — |
| Top Search & Filter Bar (`searchRow`) | `gap: 8px` | Crisp Home-matched boxy controls | Placed directly at top (no title or online strip) |
| Search Box (`searchBox`) | `flex: 1`, `height: 46px`, `paddingHorizontal: 13px`, `gap: 9px` | `borderRadius: 4px`, `#FFFFFF`, `borderWidth: 1.5px` (`#1E1B4B`), offset shadow `(2, 2)` | Placeholder `14px` |
| Filter Button (`filterSideBtn`) | `48px × 46px` | `borderRadius: 4px`, `#FFFFFF` (`#EDE9FE` when active), `borderWidth: 1.5px` (`#1E1B4B`), dot `7px × 7px` | Opens Filter Messages modal |
| `Chats \| Requests` Switch (`segTrack`) | `height: 44px`, `padding: 3px` | `borderRadius: 22px`, `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), `Shadows.pill` | Active option `#EDE9FE`, `borderRadius: 19px` |
| Conversation Row Card (`chatRow`) | `paddingHorizontal: 12px`, `paddingVertical: 12px`, `gap: 12px`, list `gap: 4px` | `borderRadius: 22px`; unread tint `#EDE9FE` | `StudentAvatar` `46px × 46px` (`borderWidth: 1.5px`); unread count badge `minWidth: 22px`, `height: 22px`, `borderRadius: 11px` |
| Filter Messages Modal Card (`modalCard`) | `padding: 16px` inside `padding: 20px` backdrop | `borderRadius: 22px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF` | Close button `30px × 30px`; option rows `paddingHorizontal: 12px`, `paddingVertical: 10px` |

---

## 2. Active Chat Thread View (`src/components/ChatThreadView.tsx`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Thread Header (`chatHeader`) | `paddingHorizontal: 14px`, `paddingBottom: 12px`, `gap: 10px` | `#FFFFFF`, `borderBottomWidth: 1px` (`#EAE7F2`) | Back button `38px × 38px` (`borderRadius: 19px`); online dot `11px × 11px`; shared media pill `height: 36px` (`borderRadius: 18px`) |
| Shared Media Drawer (`sharedDrawer`) | `paddingHorizontal: 16px`, `paddingVertical: 11px`, `gap: 8px` | `sharedChip`: `borderRadius: 12px`, `maxWidth: 190px`, `paddingHorizontal: 10px`, `paddingVertical: 7px` | Expandable shared files strip |
| Message Bubble (`bubble`) | `maxWidth: '82%'`, `paddingVertical: 10px`, `paddingHorizontal: 13px`, `gap: 6px` | `borderRadius: 18px` (`4px` tail corner on sender/receiver side); `chatMessages`: `padding: 16px`, `gap: 10px` | Text `14px` (`lineHeight: 20px`); time `10px` |
| Date Divider Pill (`dateDivider`) | `paddingHorizontal: 12px`, `paddingVertical: 4px`, `marginBottom: 4px` | `borderRadius: 999px`, `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), `Shadows.pill` | `11px` |
| Attachment Cards Inside Bubbles | Doc card: `minWidth: 200px`, `padding: 9px`, `borderRadius: 12px`; Image thumb: `210px × 138px`, `borderRadius: 12px`; Audio card: `minWidth: 188px`, `borderRadius: 12px` | `docExtBadge`: `34px × 34px` (`borderRadius: 9px`); `audioPlayBtn`: `28px × 28px` | Waveform bars `width: 3px`, `gap: 3px` |
| Attachment & Emoji Tray (`trayCard`) | `padding: 12px`, `gap: 10px`; upload drop zone `borderRadius: 14px`, `borderStyle: 'dashed'` | `borderRadius: 18px`, `#FAF9FE`, `borderWidth: 1px` (`#E2D9FA`) | `attachTile`: `flex: 1`, `borderRadius: 12px`, `paddingVertical: 8px`; `emojiCell`: `width: '16.4%'`, `height: 36px`; `stickerPill`: `borderRadius: 14px` |
| Bottom Composer Dock (`bottomDock`) | `paddingTop: 8px`, `paddingHorizontal: 12px`, `gap: 8px` | `#FFFFFF`, `borderTopWidth: 1px` (`#EAE7F2`) | No call/voice mic clutter per user spec; supports files, docs, photos, emoji & quick replies |
