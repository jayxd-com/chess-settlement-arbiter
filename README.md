# Chess Settlement Arbiter

An automated financial settlement layer and game clearinghouse for competitive chess platforms.

## Overview
Chess Settlement Arbiter is a high-fidelity prototype designed for chess betting platforms, tournament organizers, and gaming marketplaces. It solves the "trust problem" in digital chess settlements by using deterministic logic to calculate payouts based on official PGN (Portable Game Notation) data.

## Key Features
- **Deterministic Settlement:** Automatic payout calculation based on game termination (Checkmate, Resignation, Timeout).
- **Split-D Logic:** Mock engine-integrated logic for handling resignations and partial payouts based on board evaluation.
- **Fintech Dashboard:** A professional "Banker-grade" UI built with Next.js, Tailwind CSS, and Shadcn UI.
- **PGN Ingestion:** Real-time parsing of chess games using `chess.js`.
- **Institutional Metrics:** Track Total Value Locked (TVL), transaction counts, and trust scores.

## Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS (v4)
- **Components:** Shadcn UI (Radix UI)
- **Chess Logic:** Chess.js
- **Type Safety:** TypeScript

## Demo Scenarios
The dashboard includes four pre-configured cases to demonstrate the arbiter's logic:
1. **White Mate:** 90% payout to White, 10% platform fee.
2. **White Resignation:** Payout split based on a mock engine evaluation (+5.2 favoring winner).
3. **Black Mate:** 90% payout to Black, 10% platform fee.
4. **Black Resignation:** Payout split based on evaluation.

## Getting Started
1. Clone the repository.
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000) to view the Arbiter Dashboard.

## Deployment & Scaling
This project is designed to be integrated with **Stripe Connect** or Blockchain smart contracts to handle real financial transactions at scale.