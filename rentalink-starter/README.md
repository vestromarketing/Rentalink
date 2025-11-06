# Rentalink — Airbnb-like Starter (Light Blue + White)

A modern full‑stack starter inspired by Airbnb, tailored to the **Rentalink** concept (AI‑powered rentals with pre‑void listings, automated screening, and AI matchmaking).

This repo contains:
- `client`: React single‑page app with a clean light‑blue/white theme.
- `server`: Express.js mock API (in‑memory/JSON) simulating core Rentalink features.

## Quick Start
### 1) Prereqs
- Node.js 18+ and npm installed.

### 2) Install deps
```bash
# in /server
npm install
npm run dev

# in /client (new terminal)
npm install
npm run dev
```
- Server runs on `http://localhost:4000`
- Client runs on `http://localhost:5173` (Vite)

### 3) Login (mock) & Explore
Use the **Auth** page to pick a mock role (landlord/tenant/pro). Navigate via the top navbar:
- **Home**: hero + search + highlights
- **Listings**: browse and filter listings; view **upcoming** pre‑void units
- **Listing Detail**: view, apply, reserve
- **Landlord Dashboard**: post/update listings, see AI matches and screening
- **Tenant Dashboard**: see matches, applications, and reviews
- **Professionals**: local trades/legal directory
- **Auth**: switch mock user

## Architecture
- **Theme**: light blue & white, rounded corners, soft shadows, modern typography.
- **Client**: React + Vite + React Router, small design system in CSS.
- **Server**: Express + CORS; endpoints for listings, matching, screening, reviews.
- **Data**: JSON files under `server/data/*` (loaded at boot). Not persistent beyond edits.

## Concept Features Included (Mocked)
- **Pre‑Void Listings**: `availability` supports `available_now` and `upcoming` with dates.
- **Automated Screening**: mock `/api/screening` returns risk band based on income:rent ratio & credit score.
- **AI Matchmaking**: `/api/match` ranks listings by budget fit, preferences, and reliability proxy.
- **Transparent Reviews**: `/api/reviews` stores and fetches landlord/tenant reviews.
- **Professionals**: verified trades/legal with auto‑dispatch placeholder.

## Next Steps (MVP Roadmap)
- Wire real Open Banking & credit APIs for screening.
- Replace mock matcher with a trained model (start with gradient boosting / ranking SVM).
- Add SSO/OAuth and real auth (Supabase/Auth0/Clerk).
- Add payments (Stripe) for rent collection; implement 3% fee logic.
- Add jobs marketplace flows for professionals (5–10% fee).
- Add premium analytics tier & (optional) guaranteed rent module.
- Instrument telemetry and A/B tests.

## Deploy
- **Server**: Deploy to Render/Fly/Heroku; set `PORT` env.
- **Client**: `npm run build` then host `dist/` on Netlify/Vercel.
- Update client `.env` `VITE_API_URL` when deploying.

---

© 2025 Rentalink Starter
