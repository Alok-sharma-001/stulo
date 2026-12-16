# Event Detail Screen (`EventDetailScreen.tsx`)

**Route:** `'detail'` (opened from any Featured, Showcase, or Ticket card)  
**Source:** [src/screens/EventDetailScreen.tsx](../../src/screens/EventDetailScreen.tsx)  
**BottomNav:** Hidden (replaced by fixed bottom registration dock)

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Container | `flex: 1`, `backgroundColor: #FFFFFF` | ScrollView + sticky bottom registration bar | — |
| Top Event Hero Banner (`banner`) | `width: 100%`, dynamic height `196px–420px` from `contentWidth / clamp(aspectRatio, 0.78, 2.15)` | `#0F172A` fallback, `resizeMode="cover"`, top gradient scrim `height: 110px` | Adapts dynamically to uploaded image resolution via `resolveAssetSource` / `Image.getSize` / `onLoad`; floating `dtop` (`40px × 40px` `roundBtn`) |
| Floating Header Action Buttons (`roundBtn`) | `40px × 40px` (`Back`, `Share`, `Save`) | `borderRadius: 20px`, `rgba(15,23,42,0.55)`, `borderWidth: 1px` (`rgba(255,255,255,0.2)`) | Icons `20px–21px` |
| Overlapping Main Info Sheet (`dcard`) | `marginTop: -22px`, `padding: hPad` (`20px` / `16px`) | `borderTopLeftRadius: 26px`, `borderTopRightRadius: 26px`, `#FFFFFF` | Title `25px` (`lineHeight: 31px`, `22px`/`28px` compact) |
| Meta & Organizer Row (`dm`, `dorg`) | `gap: 16px` / `marginTop: 10px` | Simple `#6B7280` Ionicons `15px`; plain organizer text (`14px`) without avatar icon | Monochrome metadata icons |
| Quick Info Grid Cards (`gi`) | Width `giWidth` = `Math.floor((contentWidth - hPad * 2 - 10) / 2)` (`170px` @ `390px`), `padding: 10px`, `gap: 10px` | `borderRadius: 16px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF` | Neutral `giIconSimple` `38px × 38px` (`borderRadius: 11px`, `#F3F4F6` fill, `#E5E7EB` border, `#4B5563` icon) |
| Neutral Tag Capsules (`tg2`) | `height: 28px`, `paddingHorizontal: 12px`, `marginTop: 12px`, `gap: 8px` | `borderRadius: 14px`, `#F3F4F6`, `1px` `#E5E7EB` border, `#4B5563` text | Simple neutral theme for `Everyone can apply` and category pill |
| Sticky Section Tabs + Roadmap Line (`dtabsWrap`) | `paddingHorizontal: hPad`, `paddingVertical: 10px`, `gap: 8px`; `roadmapLineTrack`: `height: 3px` | `tabChip`: `height: 36px`, `paddingHorizontal: 15px`, `borderRadius: 18px`, `#FFFFFF` (`#F5F3FF` + `1.5px` `#4532A9` active) | Auto-switches active tab and fills `#3B198C` roadmap progress line during scroll (`Stages & Timeline`, `Details`, `Prizes`, `FAQs`) |
| Section Container (`dsec`) & Accent Bar | `paddingHorizontal: hPad`, `paddingTop: 24px`; `dsecBar`: `4px × 20px` (`borderRadius: 2px`) | Heading `18px` bold | `marginBottom: 14px` |
| Stage Date Tile, Connector & Stage Card (`dt`, `stageLine`, `sc`) | Date tile `44px × 48px` (`borderRadius: 10px`); `stageLine` `width: 2px`; Stage card `flex: 1`, `padding: 14px` | Header month band `height: 16px` (`#1E293B`); vertical `#DDD6FE` connector; card `borderRadius: 16px` | Roadmap timeline flow across stages |
| Prizes & Rewards Section (`prizeHero`, `prizeWinnerCard`, `prizeRunnerCard`, `certStrip`) | `gap: 10px`; Hero padding `16px`; Winner padding `14px`; 2-col Runner-Up row `gap: 10px` | Hero gradient `#170936 → #24105B` (`borderRadius: 18px`); Tier cards `borderRadius: 16px` (`#E5DFEF` border); `certStrip` `borderRadius: 14px` | Shows total prize pool, 1st/2nd/3rd reward breakdowns, and participation certificate strip |
| Contact the Organisers Card (`orgc`, `contactCircleBtn`) | `padding: 14px`, `gap: 12px`; `OrgAvatar` `44px`; action buttons `38px × 38px` (`gap: 8px`) | `borderRadius: 18px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF`; purple `#3B198C` `borderRadius: 19px` Call & Mail buttons | Shows `Event Host` role (`#3B198C`) + email/phone text + interactive Call/Email actions |
| FAQ Accordion Cards (`fq`) | `marginBottom: 10px`, header `minHeight: 50px`, `paddingHorizontal: 16px` | `borderRadius: 16px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF` | Answer `paddingBottom: 14px`, `13px` (`lineHeight: 20px`) |
| Sticky Bottom Registration Bar (`dbar`) | `paddingTop: 12px`, `paddingHorizontal: 20px`, `paddingBottom: insets.bottom + 12px`, `gap: 12px` | `rgba(255,255,255,0.98)`, `borderTopWidth: 1px` (`#EAE7F2`), negative shadow `-4px` | Shows fee (`18px`) + `BrandButton` CTA |
