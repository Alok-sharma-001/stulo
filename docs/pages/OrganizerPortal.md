# Organizer & Recruiter Portal (`OrganizerPortalScreen.tsx`)

**Route:** `'organizer'` (accessible via `"I'm a Recruiter"` in `AuthScreen`, or `Host Jobs, Internships & Events` card in `ProfileScreen`)  
**Sources:**
- [src/organizer/OrganizerPortalScreen.tsx](../../src/organizer/OrganizerPortalScreen.tsx)
- [src/organizer/HostOpportunityModal.tsx](../../src/organizer/HostOpportunityModal.tsx)
- [src/organizer/OrganizerDashboardViews.tsx](../../src/organizer/OrganizerDashboardViews.tsx)
- [src/organizer/OrganizerEditorView.tsx](../../src/organizer/OrganizerEditorView.tsx)
- [src/organizer/OrganizerRegistrationsView.tsx](../../src/organizer/OrganizerRegistrationsView.tsx)
- [src/organizer/AssessmentBuilderModal.tsx](../../src/organizer/AssessmentBuilderModal.tsx)
- [src/components/CreateTeamModal.tsx](../../src/components/CreateTeamModal.tsx)
- [src/components/CandidateQuizModal.tsx](../../src/components/CandidateQuizModal.tsx)

**BottomNav:** Hidden (uses desktop sidebar at `width >= 840px`; dedicated mobile app bottom tab bar `Dashboard`, `Registrations`, `Edit`, `Stats`, `More` + slide-out drawer on compact viewports)

---

## Layout & Component Dimensions

| Element | Dimensions & Spacing | Styling & Radius | Notes |
| --- | --- | --- | --- |
| Desktop Web Shell (`organizerDesktopShell`) | `maxWidth: 1280px`, `flex: 1` | Responsive split workspace (`desktopSidebar` `width: 256px` + flexible `mainPane`) | Expands beyond standard `520px` mobile shell when viewing `'organizer'` |
| Portal Top App Bar (`topBar`) | `paddingHorizontal: 16px`, `paddingBottom: 11px`, `gap: 10px` | `#1E0C47` fill, responsive `72×25` (mobile) / `88×30` (desktop) wordmark + `ORGANIZER PORTAL` badge (`isWide`) | Quick `Host` button (`height: 34px`) + `Student App` / `Student` switcher |
| Mobile Organizer Bottom Nav (`mobileBottomNav`) | `paddingHorizontal: 6px`, `paddingBottom: max(insets.bottom, 8px)` | `#FFFFFF`, top `3px` active indicator `#3B198C` | 5 mobile tabs: `Dashboard`, `Registrations`, `Edit`, `Stats`, `More` |
| `Host an Opportunity` Modal (`HostOpportunityModal.tsx`) | `maxWidth: 480px`, `maxHeight: '86%'`, `padding: 16px`, `gap: 10px` | `borderRadius: 22px`, `#FFFFFF`, `Shadows.card`; info banner `borderRadius: 12px` (`#EDE9FE`) | 6 entry options (`Post a Job`, `Post an Internship`, `Opportunity >` 6 subcategories, `Post a Festival`, `Assessments`, `Go to organizer dashboard >`) |
| KPI Stat Cards (`kpiCard`) | `minWidth: 146px`, `flex: 1`, `padding: 14px`, `gap: 12px` | `borderRadius: 16px`, `#FFFFFF`, `1px` (`#EAE7F2`) border | `Complete Registrations`, `Brand Impressions`, `Ratings & Reviews`, `Payments` |
| Analytics Charts (`Registration Overview`, `Domains`) | SVG `height: 106px` (`viewBox 0 0 300 106`); Domain track `height: 7px` | `borderRadius: 18px` cards; `#3B198C` polyline stroke `3px` | Paired with `Quick Edits` deadline/visibility/branding controls |
| Manage Registrations & Stages Workspace (`OrganizerRegistrationsView.tsx`) | Left Stages Rail `width: 230px` (`isWide`) / full-width stacked (`!isWide`); Mobile candidate cards `mobileCandCard` (`padding: 12px`, `borderRadius: 14px`) | Stage tiles `borderRadius: 12px`; Bulk action chips `height: 32px`, `borderRadius: 9px` | Renders desktop table on wide screens and touch-friendly participant cards on mobile; row tap opens `Candidate Details` |
| Stage & Assessment Builder (`AssessmentBuilderModal.tsx`) | Full modal sheet `maxHeight: '94%'`, `borderTopLeftRadius: 24px` | 4 Creation Cards 2×2 mobile grid (`flexBasis: 47%`, `minWidth: 132px`, `borderRadius: 14px`); `Select Question Type` drawer `maxWidth: 440px` | Supports `Basic Info`, `Assessment settings`, `Sections`, `Evaluation`, `Declare Result`, all 12 question types, and live `Play Demo` |
| Candidate Team & Quiz Flow (`CreateTeamModal.tsx`, `CandidateQuizModal.tsx`) | Team modal `borderTopLeftRadius: 24px`; Quiz summary donut SVG `120px × 120px` (`r: 46`, `strokeWidth: 14`) | Palette dots `34px × 34px` (`borderRadius: 10px`); Answer cards `padding: 13px`, `borderRadius: 12px` | Connected directly on `EventDetailScreen` (`Create / Manage Team` & `Take Assessment`) and Organizer `Play Demo` |
