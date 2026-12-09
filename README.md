# Satark | सतर्क

> Offline-first, voice-guided digital safety and cyber fraud awareness web application (PWA) designed for senior citizens (60+).

---

## Overview

Satark is a client-side Progressive Web App (PWA) built with React, TypeScript, and Vite. All message analysis, voice readout, and user progress run locally in the browser with zero backend servers or external tracking.

- **Senior-First Accessibility (60+ UX)**: 18px+ base typography (`Atkinson Hyperlegible` & `Noto Sans Devanagari`), one-tap `A+` text scaling (`Normal` / `Large` / `Extra Large`), high-contrast light & dark themes, 48px–56px touch targets, and `prefers-reduced-motion` support.
- **Multilingual Voice Guidance**: Localized in English, Hindi (`हिन्दी`), and Marathi (`मराठी`) using `i18next` and Web Speech API (`speech.ts`).
- **Offline Rule-Based Message Checker**: Analyzes pasted SMS, WhatsApp forwards, and links locally via deterministic rules (`rules.ts`) without sending data over the network.
- **Interactive Scam Simulator**: Safe practice scenarios for fake UPI cashback traps, electricity disconnection SMS, and mock banking flows.
- **Emergency 1930 Helpline & Golden Hour Checklist**: Persistent bottom emergency bar, 5-step account freeze checklist, and direct `1930` / `112` helpline directory.

---

## Tech Stack

- **Frontend**: React 18, TypeScript, React Router v6, Lucide Icons
- **Build & PWA**: Vite 5, `vite-plugin-pwa` (Workbox offline precaching)
- **Localization**: `i18next`, `react-i18next` (`en`, `hi`, `mr`)
- **Local Persistence**: `idb` (IndexedDB) + `localStorage`
- **Testing**: Vitest, Testing Library, jsdom

---

## Setup & Running Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev -- --host
```
Open `http://localhost:5173` in your browser or open the displayed local network URL on mobile.

### 3. Run test suite
```bash
npm test
```
Runs 47 Vitest unit and integration tests across 8 test files covering deterministic scam rules, caregiver consent logic, helpline integrity, storage, tips, news, simulator flows, and trilingual locale parity.

### 4. Build for production
```bash
npm run build
```
Runs `tsc && vite build` and outputs an optimized, PWA-enabled production bundle in `dist/` with service worker precaching.

### 5. Preview production build
```bash
npm run preview
```

---

## Project Structure

```text
├── src/
│   ├── components/         # Reusable senior-friendly UI (TopBar, ListenButton, PanicBar, TipBox, NewsSection, ProgressBar)
│   ├── data/               # Static offline JSON data (rules, scenarios, lessons, helplines, news, tips, faqs)
│   ├── features/
│   │   ├── caregiver/      # Caregiver consent and family linking flow
│   │   ├── checker/        # Offline message risk analyzer and result cards
│   │   ├── extras/         # FAQs, Scam of the Week, Printable safety card, Legal pages
│   │   ├── help/           # Help Hub, 1930 checklist, Verify flow, Helpline directory
│   │   ├── learn/          # Interactive scam awareness lessons and quizzes
│   │   ├── onboarding/     # Step-by-step setup flow with Skip option
│   │   └── simulator/      # Safe Browsing hub, scam scenarios, Practice Bank
│   ├── locales/            # en.json, hi.json, mr.json
│   ├── pages/              # Route pages (LandingPage, AppShell, Home, Practise, Check, Learn, Help, Profile, SettingsPage)
│   ├── services/           # Offline storage (storage.ts), TTS (speech.ts), Rule engine (rules.ts)
│   └── styles/             # Design tokens (tokens.css) and global accessible styles (global.css)
├── tests/                  # Vitest test suite (8 files, 47 tests)
└── docs/                   # Architectural notes, privacy model, and test plans
```
