# GEMINI_PROTOTYPE.md: PayCheckMates Demo Instructions

## Project Context
Building a "Smoke & Mirrors" prototype for a Chess Settlement Layer (Banker). 
**Note:** This is a UI-heavy demo. We are using `chess.js` for real PGN parsing, but mocking the heavy Stockfish/Stripe logic to demonstrate the *Workflow*.

## Architectural Directives
1. **Style:** Use "Fintech/Banker" aesthetics. Slate-950 backgrounds, crisp borders, high-contrast badges (Neon Cyan/Purple). No gaming/casino imagery.
2. **Framework:** Next.js 14+ (App Router), Tailwind CSS v3/v4, Shadcn UI.
3. **Data Handling:** 
   - Use `src/lib/settlement-engine.ts` for logic.
   - Use `src/app/dashboard/page.tsx` as the main hub.

## Code Standards
- **Parsing:** Always wrap `chess.loadPgn()` in a try/catch.
- **Finances:** Use `Intl.NumberFormat` for all currency display (USD).
- **Feedback:** Use `Skeleton` loaders for the "Mock Analysis" phase to give a sense of "Engine weight."

## Immediate Task (When CLI Starts)
When I run the CLI in the new project:
1. **Verify:** Check if `chess.js` and `shadcn` components are installed.
2. **Implement Engine:** Build the logic in `src/lib/settlement-engine.ts`.
3. **Build Dashboard:** Create the "Arbiter Dashboard" with a PGN input and a "Settlement Result" breakdown.

## Mock Logic Reference
- **Checkmate:** Payout = 90% Winner / 10% Platform.
- **Resignation:** Payout = Based on `engineScore` (+/- 5.2 points).
- **Fees:** Platform consistently takes 10-20% depending on the mode.
