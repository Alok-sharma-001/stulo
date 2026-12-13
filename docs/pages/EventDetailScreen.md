# Event Detail Screen (`EventDetailScreen.tsx`)

**Route:** `'detail'` (opened from any Featured, Showcase, or Ticket card)  
**Source:** [src/screens/EventDetailScreen.tsx](../../src/screens/EventDetailScreen.tsx)  
**BottomNav:** Hidden (replaced by fixed bottom registration dock)

---

## Screen Layout & Card Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Root Container | `flex: 1`, `backgroundColor: #FFFFFF` | ScrollView + sticky bottom registration bar | — |
| Top Event Hero Banner (`banner`) | `width: 100%`, `height: 250px` | `#0F172A` fallback, `resizeMode="cover"`, top gradient scrim `height: 110px` | Floating action bar (`dtop`) at `left: 20px`, `right: 20px`, `gap: 10px` |
| Floating Header Action Buttons (`roundBtn`) | `40px × 40px` (`Back`, `Share`, `Save`) | `borderRadius: 20px`, `rgba(15,23,42,0.55)`, `borderWidth: 1px` (`rgba(255,255,255,0.2)`) | Icons `20px–21px` |
| Overlapping Main Info Sheet (`dcard`) | `marginTop: -22px`, `padding: hPad` (`20px` / `16px`) | `borderTopLeftRadius: 26px`, `borderTopRightRadius: 26px`, `#FFFFFF` | Title `25px` (`lineHeight: 31px`, `22px`/`28px` compact) |
| Meta & Organizer Row (`dm`, `dorg`) | `gap: 16px` / `gap: 8px`, `marginTop: 10px` | Meta text `13px`; Organizer `OrgAvatar` + `14px` label | — |
| Quick Info Grid Cards (`gi`) | Width `giWidth` = `Math.floor((contentWidth - hPad * 2 - 10) / 2)` (`170px` @ `390px`), `padding: 10px`, `gap: 10px` | `borderRadius: 16px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF` | Inner `CircleIcon` `38px × 38px` (`borderRadius: 12px`); value `13px`, label `11px` |
| Category Tag Pills (`tg2`) | `height: 28px`, `paddingHorizontal: 12px`, `marginTop: 12px`, `gap: 8px` | `borderRadius: 14px`, `#F4F2FA` / category theme colors | Text `12px` |
| Sticky Section Tab Bar (`dtabsWrap`) | `paddingHorizontal: 20px`, `paddingVertical: 10px`, `gap: 8px` | `tabChip`: `height: 36px`, `paddingHorizontal: 15px`, `borderRadius: 18px` | Tabs: `Stages & Timeline`, `Details`, `Prizes`, `FAQs` |
| Section Container (`dsec`) & Accent Bar | `paddingHorizontal: 20px`, `paddingTop: 24px`; `dsecBar`: `4px × 20px` (`borderRadius: 2px`) | Heading `18px` bold | `marginBottom: 14px` |
| Stage Date Tile & Stage Card (`dt`, `sc`) | Date tile `44px × 48px` (`borderRadius: 10px`, `borderWidth: 1.5px`); Stage card `flex: 1`, `padding: 14px`, `borderRadius: 16px` | Header month band `height: 16px` (`#1E293B`); card `borderWidth: 1px` (`#EAE7F2`) | Row `gap: 12px`, `marginBottom: 12px` |
| Prize Pool 3-Column Cards (`pzc`) | `flex: 1`, `gap: 10px`, `paddingVertical: 14px`, `paddingHorizontal: 8px` | `borderRadius: 18px`, centered medal badge `38px × 38px` (`borderRadius: 19px`) | Value `16px`, label `11px` |
| Organizer Card (`orgc`) | `padding: 14px`, `gap: 12px` | `borderRadius: 18px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF` | Shadow radius `8px` |
| FAQ Accordion Cards (`fq`) | `marginBottom: 10px`, header `minHeight: 50px`, `paddingHorizontal: 16px` | `borderRadius: 16px`, `borderWidth: 1px` (`#EAE7F2`), `#FFFFFF` | Answer `paddingBottom: 14px`, `13px` (`lineHeight: 20px`) |
| Sticky Bottom Registration Bar (`dbar`) | `paddingTop: 12px`, `paddingHorizontal: 20px`, `paddingBottom: insets.bottom + 12px`, `gap: 12px` | `rgba(255,255,255,0.98)`, `borderTopWidth: 1px` (`#EAE7F2`), negative shadow `-4px` | Shows fee (`18px`) + `BrandButton` CTA |
