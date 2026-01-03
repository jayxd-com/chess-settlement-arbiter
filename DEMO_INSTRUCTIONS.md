# PayCheckMates: Prototype Demo Instructions

## 1. Objective
Create a **"High-Fidelity UI / Low-Fidelity Logic"** prototype to demonstrate:
1.  **"Fintech" Aesthetic:** Professional, trust-inspiring UI (Shadcn).
2.  **PGN Parsing:** Ability to read chess files (Real `chess.js`).
3.  **Settlement Logic:** Show the "Split-D" math payout (Mocked for specific cases).

**Goal:** Prove to the client we understand the "Banker" role.

---

## 2. Setup (Run inside `~/dev`)

### A. Initialize Project
```bash
# 1. Create Next.js App (TypeScript, Tailwind, ESLint)
npx create-next-app@latest paycheck-demo --typescript --tailwind --eslint
cd paycheck-demo

# 2. Install Dependencies
npm install chess.js lucide-react clsx tailwind-merge

# 3. Initialize Shadcn UI (The "Fintech" Look)
npx shadcn-ui@latest init
# (Select: Slate, CSS Variables: Yes)

# 4. Add Components
npx shadcn-ui@latest add card button input table badge alert-dialog separator
```

---

## 3. The "Smoke & Mirrors" Logic

### A. Create the Service (`src/lib/settlement-engine.ts`)
This file mixes real PGN parsing with "Mocked" financial math.

```typescript
import { Chess } from 'chess.js';

export interface SettlementResult {
  winner: string;
  method: 'CHECKMATE' | 'RESIGNATION' | 'TIMEOUT';
  payoutWhite: number;
  payoutBlack: number;
  platformFee: number;
  engineScore?: number; // The "Fake" Stockfish score
}

export function calculateSettlement(pgnString: string, ante: number = 100): SettlementResult {
  const chess = new Chess();
  
  try {
    chess.loadPgn(pgnString);
  } catch (e) {
    throw new Error("Invalid PGN Format");
  }

  const header = chess.header();
  const result = header['Result']; // "1-0", "0-1", or "1/2-1/2"
  
  // LOGIC 1: Real Checkmate Detection (Winner takes 90%, Platform 10%)
  if (result === '1-0' && !pgnString.includes("Resigns")) {
     return {
        winner: 'White',
        method: 'CHECKMATE',
        payoutWhite: ante * 1.8, // Winner gets pot minus fee
        payoutBlack: 0,
        platformFee: ante * 0.2
     };
  }

  // LOGIC 2: Mocked "Split-D" (Triggered by specific dummy PGNs)
  // If Black resigns, we "pretend" Engine analyzed it
  if (result === '1-0' && pgnString.includes("Resigns")) {
     const mockEngineScore = 5.2; // Pretend White was winning by 5 pawns
     return {
        winner: 'White',
        method: 'RESIGNATION',
        // Complicated formula mocked here:
        payoutWhite: ante + (mockEngineScore * 10), 
        payoutBlack: ante - (mockEngineScore * 10) - 20, 
        platformFee: 20,
        engineScore: mockEngineScore
     };
  }

  return { winner: 'Draw', method: 'TIMEOUT', payoutWhite: ante, payoutBlack: ante, platformFee: 0 };
}
```

---

## 4. The UI Components (The "Banker" Dashboard)

### A. Main Page (`src/app/page.tsx`)
Build a dashboard with:
1.  **Header:** "PayCheck Settlement Layer (Admin)".
2.  **Stats Bar:** "Total Value Locked: $14,020".
3.  **Action Area:** A Textarea to paste PGN.
4.  **Result Card:** Shows the breakdown ONLY after "Analyze" is clicked.

---

## 5. Demo Data (Copy-Paste these during demo)

### Case 1: The Knockout (Clean Win)
*Result: White wins $180.*
```text
[Event "Demo Game 1"]
[Site "PayCheckMates"]
[Date "2026.01.03"]
[Round "1"]
[White "Alice"]
[Black "Bob"]
[Result "1-0"]

1. e4 e5 2. Bc4 Bc5 3. Qh5 Nf6 4. Qxf7# 1-0
```

### Case 2: The Resignation (Split-D Math)
*Result: White was winning (+5.2), so they get partial payout.*
```text
[Event "Demo Game 2"]
[Site "PayCheckMates"]
[White "Alice"]
[Black "Bob"]
[Result "1-0"]
[Termination "Bob Resigns"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 1-0
```
