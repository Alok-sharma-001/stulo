# Home Screen (`HomeScreen.tsx`)

**Route:** `'home'` (primary landing tab inside app shell)  
**Source:** [src/screens/HomeScreen.tsx](../../src/screens/HomeScreen.tsx)  
**Related Components:** `HeroStoriesRow`, `TechFestBanner`, `CategoryStickerRow`, `EventShowcaseCard`, `PromoBannerSlider`, `SelectCampusModal`, `HomeFilterSheet`  
**BottomNav:** Visible (`Home` tab active)

---

## 1. Sticky Top Navigation & Hero Container

| Component / Card | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Sticky Header Bar | `position: 'absolute'`, `paddingTop: insets.top + 10px`, `paddingBottom: 10px`, `paddingHorizontal: hPad` | Animated transition to white + `1px` bottom border (`#EAE7F2`) on scroll | Collapses greeting row on scroll (`stickyHeaderHeight`) |
| Greeting & Campus Trigger | `marginBottom: 12px`, `gap: 4px` on `locBtn` | `Good morning, Alok` (`16.5px`/`18px`) + `{campus.name} · {campus.city}` (`12px`) | Tapping opens `SelectCampusModal` |
| Header Action Buttons (`Registered` & `Bell`) | `34px × 36px` each (`gap: 8px`) | Icons `22px` white; `regBadge`: `minWidth: 16px`, `height: 15px`, `borderRadius: 7.5px`; `notifDot`: `8px × 8px`, `borderRadius: 4px` | Badge/dot `#F400DC` with `1.5px` `#170936` border |
| Search Box Card | `flex: 1`, `height: 46px`, `paddingHorizontal: 13px`, `gap: 9px` | `borderRadius: 4px`, `#FFFFFF`, `borderWidth: 1.5px` (`#1E1B4B`), offset shadow `(2, 2)` | Placeholder `14px` |
| Side Filter Card Button | `48px × 46px`, `marginLeft` via `gap: 8px` | `borderRadius: 4px`, `#FFFFFF` (`#EDE9FE` when active), `borderWidth: 1.5px` (`#1E1B4B`), active dot `7px × 7px` | Opens `HomeFilterSheet` |
| Deep Indigo Hero Wrapper | `paddingTop: stickyHeaderHeight - 2px`, `paddingBottom: 22px`, `paddingHorizontal: hPad` | `borderBottomLeftRadius: 28px`, `borderBottomRightRadius: 28px`, gradient `#170936 → #24105B → #3A168B`, shadow radius `18px` | Houses Stories, TECHBASH Banner & Category Row |

---

## 2. Hero Sub-Components (Inside Hero Gradient)

### Campus Stories Row (`src/components/HeroStoriesRow.tsx`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Horizontal Row Container | `paddingTop: 6px`, `paddingBottom: 6px`, `gap: 12px` | Horizontal `ScrollView` | First item: `stulo.live` |
| Story Slot (`storySlot`) | `width: ringSize + 6px` (`70px` compact / `76px` standard) | Centered avatar + `11px` handle text (`marginTop: 5px`) | Ring: `64px` compact / `70px` standard (`borderRadius: ringSize / 2`) |
| Inner Cutout & Portrait Image | Cutout `ringSize - 5px`; Avatar `ringSize - 10px` (`54px` / `60px`) | Gradient border `#DDD6FE → #A855F7 → #6D28D9 → #38BDF8` | `liveBadge`: `22px × 22px`, `borderRadius: 11px`, `#7C3AED` |
| Story Viewer Modal Card | `width: 100%`, `maxWidth: 380px`, `borderRadius: 22px`, `padding: 16px`, `gap: 12px` | Media poster `height: 220px`, `borderRadius: 16px`; CTA `height: 44px`, `borderRadius: 12px` | Header avatar `38px × 38px` |

### Interactive TECHBASH Banner (`src/components/TechFestBanner.tsx`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Stage Container (`outerStage`) | `width: 100%`, `height: 114px` (compact) / `132px` (standard), `marginBottom: 4px` | Flash overlay `borderRadius: 16px` | Tap replays collision animation |
| Mascots (`RobotMascot`, `ChipMascot`) | `34px` (compact) / `42px` (standard) | Vector SVGs (`gap: 6px / 8px`) | Center BAM badge `52px × 52px` |
| Rainbow Dots Strip | `height: 38px` (compact) / `46px` (standard) | Absolute bottom layer | Multi-color animated dot wave |

### Category Sticker Cards (`src/components/CategoryStickerRow.tsx`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Horizontal Scroll Row | `paddingTop: 12px`, `paddingBottom: 10px`, `gap: 13px` | Straight horizontal `0deg` line | 9 categories (`Internships`, `Jobs`, `Competitions`, etc.) |
| Category Card (`StickerCard`) | `width: 82px` (compact) / `88px` (standard), `paddingTop: 13px`, `paddingBottom: 9px`, `paddingHorizontal: 4px` | `borderRadius: 14px`, `borderWidth: 2px` | Hard offset shadow layer `(+4px, +4px)` |
| Top Tag Pill (`HOT`, `NEW`, `LIVE`) | `top: -10px`, `right: -6px`, `paddingHorizontal: 6px`, `paddingVertical: 1px` | `borderRadius: 6px`, `#0B0B0B` fill, `10px` white bold text | Rendered when `item.tag` is present |
| Sticker Icon Circle | `44px × 44px` (`34px × 34px` PNG inside) | `borderRadius: 22px`, `#FFFFFF` fill, `borderWidth: 2px` (`#0B0B0B`), `marginBottom: 6px` | Clean centered 3D asset |
| Count Pill | `marginTop: 5px`, `paddingHorizontal: 7px`, `paddingVertical: 1.5px` | `borderRadius: 8px`, `#0B0B0B` fill, `10.5px` white text | E.g. `240+`, `180+`, `35` |

---

## 3. Lower White Section Cards

### Featured Portrait Cards (`HomeScreen.tsx`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Card Column Wrapper | `width: 146px` | Gap between cards `12px` | First block in `lowerBody` (`paddingTop: 18px`) |
| Portrait Poster Card (`featuredPoster`) | `146px × 196px`, `padding: 10px` | `borderRadius: 14px`, `borderWidth: 1px` (`#EAE7F2`), `Shadows.card` | `topTag`: `borderRadius: 6px`; `prizePill`: `borderRadius: 8px`; `ctaPill`: `height: 22px`, `borderRadius: 11px` |
| Meta Pills Row (`featuredChip`) | `height: 22px`, `paddingHorizontal: 8px`, `marginTop: 8px`, `gap: 5px` | `borderRadius: 11px`, `borderWidth: 1px` (`#D1D5DB`), `#FFFFFF` | Followed by `13.5px` title (`marginTop: 6px`) |

### Segmented `All Events` / `My College` Toggle

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Pill Track (`segPill`) | `width: 100%`, `height: 42px`, `padding: 3px` | `borderRadius: 21px`, `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), `Shadows.pill` | Active option `borderRadius: 18px`, `#EDE9FE` fill |

### Event Showcase Card (`src/components/EventShowcaseCard.tsx`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Card Width & Poster Frame | `width: 124px` (compact) / `134px` (standard); `imageHeight: Math.round(width * 0.98)` (`122px` / `131px`) | `borderRadius: 16px`, `padding: 9px` overlay, `Shadows.card` | Gap between cards `12px` |
| Save Heart Button | `28px × 28px` | `borderRadius: 14px`, `rgba(15,8,40,0.34)` | Icon `16px` |
| Text Meta Below Image | `paddingTop: 7px`, `paddingHorizontal: 2px` | Title `14px` (`lineHeight: 18px`); green star circle `15px × 15px`; subtitle `11.5px` | — |

### My Registrations Ticket Preview Card (`HomeScreen.tsx`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Ticket Card (`tk`) | `width: ticketSnapWidth` (`min(320px, contentWidth - hPad * 2 - 24px)`), `height: 118px` | `borderRadius: 20px`, `#FFFFFF`, `borderWidth: 1px` (`#EAE7F2`), `Shadows.card` | Snap horizontal `ScrollView` (`gap: 12px`) |
| Left Details Pane (`tkLeft`) | `flex: 1`, `padding: 14px` | Category tag `height: 22px`, `borderRadius: 11px`; title `15px`; meta `12px` | — |
| Right Stub Pane (`tkRight`) | `width: 98px`, `padding: 10px`, `gap: 4px` | `borderLeftWidth: 1.5px` dashed (`#EAE7F2`), `#F8F6FE` fill | `okPill`: `height: 21px`, `borderRadius: 11px` (`#DCFCE7`) |
| Cutout Notches (Top/Bottom) | `16px × 16px` at `right: 90px` (`top: -9px`, `bottom: -9px`) | `borderRadius: 8px`, `#FFFFFF`, `borderWidth: 1px` | Ticket perforation effect |

### Promo Banner Slider (`src/components/PromoBannerSlider.tsx`)

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Promo Card (`cardOuter`) | `width: min(340px, max(250px, contentWidth - hPad * 2 - 22px))` (`328px` @ `390px`), `height: 148px` | `borderRadius: 18px`, `paddingLeft: 18px`, `paddingRight: 10px`, `Shadows.card` | 5 gradient slides (`gap: 12px`) |
| CTA Pill (`ctaPill`) | `height: 30px`, `paddingHorizontal: 15px`, `marginTop: 12px` | `borderRadius: 15px`, `#FFFFFF` fill, `11.5px` bold text | Title `20px` (`17.5px` compact) |
| Right Artwork Column | `width: 108px` (`92px` compact), `height: 100%` | Icon image `78px × 78px` compact (`92px` area) | Floating glow + spark ticks |

### Supporting Modals from Home

- **Select Campus Modal** (`SelectCampusModal.tsx`): `maxWidth: 520px` full-screen sheet, top hero icon ring `58px × 58px` (`inner 44px × 44px`), close button `34px × 34px`, search bar `height: 44px` (`borderRadius: 12px`), campus rows `paddingHorizontal: 18px`, `paddingVertical: 14px` with `40px × 40px` graduation cap circle.
- **Home Filter Bottom Sheet** (`FilterSheets.tsx`): `BottomSheet` shell with `40px` tall rounded chip pills (`borderRadius: 20px`, `paddingHorizontal: 16px`, `gap: 8px`) and `colRow` list items `height: 52px`.
