# Stulo — Campus Events, Community & Peer Networking App

A cross-platform **React Native (Expo + TypeScript)** student community and campus events application featuring an onboarding flow, event discovery & registration passes, peer networking & Aura leaderboard, real-time style messaging with attachment trays, referral rewards, and synced campus selection across iOS, Android, and Web (`react-native-web`).

---

## Tech Stack

| Layer | Technology | Version / Notes |
| --- | --- | --- |
| Framework | React Native + Expo | `react-native@0.76.5`, `expo@~52.0.0` |
| Language | TypeScript | `typescript@^5.3.3` |
| Web Runtime | React Native Web | `react-native-web@~0.19.13` |
| Safe Areas & SVG | `react-native-safe-area-context`, `react-native-svg` | `4.12.0`, `15.8.0` |
| Gradients & Fonts | `expo-linear-gradient`, `@expo-google-fonts/*` | Inter, Outfit, Bowlby One, Hind |

---

## Running Locally

```bash
npm install
npm run typecheck   # tsc --noEmit
npm run web         # Expo web preview (http://localhost:8081)
npm run android     # Android build / emulator
npm run ios         # iOS simulator (macOS)
```

---

## Responsive Grid & Global Shell (`src/utils/responsive.ts`)

| Token / Rule | Standard (`375–430px`) | Compact (`< 365px`) | Desktop Web (`> 560px`) |
| --- | --- | --- | --- |
| `WEB_MAX_SHELL_WIDTH` | `100%` | `100%` | `520px` centered shell |
| `hPad` (Horizontal Padding) | `20px` | `16px` | `20px` |
| `twoColCardWidth` | `Math.floor((contentWidth - hPad * 2 - 12) / 2)` (`169px` @ `390px`) | `Math.floor((contentWidth - hPad * 2 - 10) / 2)` | `234px` @ `520px` (3 cols on `>= 600px` native tablet) |
| `threeColCardWidth` | `Math.floor((contentWidth - hPad * 2 - 20) / 3)` (`110px` @ `390px`) | `Math.floor((contentWidth - hPad * 2 - 16) / 3)` | `153px` @ `520px` |
| `ticketSnapWidth` | `Math.min(320, Math.round(contentWidth - hPad * 2 - 24))` (`320px` @ `390px`) | Dynamic (`contentWidth - 56px`) | `320px` |
| `BottomNav` Bar | Height `62px + max(insets.bottom, 8px)` | Same | Same |
| `BottomNav` Tab Slot | `minWidth: 64px`, `height: 60px`, top bar indicator `66%` (`maxWidth: 64px`, `height: 3px`) | Same | Same |

---

## Page & Card Dimension Specifications (`docs/pages/`)

Each screen in `src/screens/` has a dedicated specification sheet documenting every container, card, badge, input, modal, and interactive bar with exact coded dimensions:

1. [Welcome Screen](docs/pages/WelcomeScreen.md) — `src/screens/WelcomeScreen.tsx`
2. [Auth Screen (Create Account & Log In)](docs/pages/AuthScreen.md) — `src/screens/AuthScreen.tsx`
3. [Forgot Password Screen](docs/pages/ForgotPasswordScreen.md) — `src/screens/ForgotPasswordScreen.tsx`
4. [Home Screen](docs/pages/HomeScreen.md) — `src/screens/HomeScreen.tsx` (Stories, TECHBASH Banner, Category Stickers, Featured Posters, Showcase Cards, Registrations Slider, Promo Slider & Select Campus Modal)
5. [Notifications Screen](docs/pages/NotificationsScreen.md) — `src/screens/NotificationsScreen.tsx`
6. [My Registrations (Tickets) Screen](docs/pages/TicketsScreen.md) — `src/screens/TicketsScreen.tsx`
7. [Events Explore Screen](docs/pages/EventsScreen.md) — `src/screens/EventsScreen.tsx`
8. [Event Detail Screen](docs/pages/EventDetailScreen.md) — `src/screens/EventDetailScreen.tsx`
9. [Community Screen](docs/pages/CommunityScreen.md) — `src/screens/CommunityScreen.tsx` (Top Aura Tiles, Aura Rank Banner, Suggested Arch Cards, Refer & Earn Promo, Network & Requests Cards, Leaderboard Modal)
10. [Referral Screen](docs/pages/ReferralScreen.md) — `src/screens/ReferralScreen.tsx`
11. [Messages & Chat Thread Screen](docs/pages/MessagesScreen.md) — `src/screens/MessagesScreen.tsx` & `src/components/ChatThreadView.tsx`
12. [Profile Screen](docs/pages/ProfileScreen.md) — `src/screens/ProfileScreen.tsx` (Hero, Legion/Rank/Aura Cards, Campus Details Card, Edit Profile Modal, Settings Modal, Select Campus Modal)

---

## Color Palette (`src/theme/colors.ts`)

| Token | Hex | Role |
| --- | --- | --- |
| `Colors.heroTop` / `heroMid` / `heroBottom` | `#170936` / `#24105B` / `#3A168B` | Hero gradients & brand dark surfaces |
| `Colors.ind` / `Colors.pur` / `Colors.vio` | `#4532A9` / `#8135AF` / `#6E23CE` | Primary brand indigo & purple actions |
| `PURPLE_CTA` / `PURPLE_SOFT` | `#3B198C` / `#EDE9FE` | Active pills, chips & secondary surfaces |
| `Colors.bg` / `Colors.bgSoft` | `#FFFFFF` / `#F7F6FC` | Clean light screen backgrounds |
| `Colors.ink` / `Colors.grey` | `#111827` / `#6B7280` | Primary & muted typography |
| `Colors.line` / `Colors.lineSoft` | `#EAE7F2` / `#F3F1F9` | Borders & hairline dividers |
