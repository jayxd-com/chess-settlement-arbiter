import { Chess } from 'chess.js';

export type SettlementResult = {
  isValid: boolean;
  error?: string;
  winner?: 'White' | 'Black' | 'Draw';
  method?: 'Checkmate' | 'Resignation' | 'Timeout' | 'Agreement' | 'Stalemate' | 'Insufficient Material';
  whitePayout: number;
  blackPayout: number;
  platformFee: number;
  engineScore?: number; // Mocked evaluation
  transactionId: string;
};

const PLATFORM_FEE_RATES = [0.10, 0.15, 0.20];

export async function calculateSettlement(pgn: string, ante: number = 100): Promise<SettlementResult> {
  // Simulating "Engine Weight" delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const chess = new Chess();
  
  try {
    chess.loadPgn(pgn);
  } catch (e) {
    return {
      isValid: false,
      error: 'Invalid PGN format. Unable to parse game.',
      whitePayout: 0,
      blackPayout: 0,
      platformFee: 0,
      transactionId: crypto.randomUUID(),
    };
  }

  const header = chess.header();
  const result = header['Result']; // e.g., "1-0", "0-1", "1/2-1/2"
  const termination = header['Termination'] || '';
  
  // Determine Winner
  let winner: SettlementResult['winner'];
  if (result === '1-0') winner = 'White';
  else if (result === '0-1') winner = 'Black';
  else winner = 'Draw';

  // Determine Method
  let method: SettlementResult['method'] = 'Agreement';
  const isCheckmate = chess.isCheckmate() || pgn.includes('#');
  const isResignation = termination.toLowerCase().includes('resigns') || pgn.toLowerCase().includes('resigns');

  if (isCheckmate) {
    method = 'Checkmate';
  } else if (isResignation) {
    method = 'Resignation';
  } else if (chess.isStalemate() || chess.isInsufficientMaterial() || chess.isDraw()) {
    method = 'Stalemate';
  } else {
    method = 'Timeout';
  }

  // Financials
  const totalPot = ante * 2;
  let platformFee = 0;
  let whitePayout = 0;
  let blackPayout = 0;
  let engineScore: number | undefined = undefined;

  if (method === 'Checkmate') {
    // LOGIC 1: Real Checkmate Detection (Winner takes 90%, Platform 10%)
    platformFee = totalPot * 0.10;
    const winnings = totalPot - platformFee;
    if (winner === 'White') {
      whitePayout = winnings;
      blackPayout = 0;
    } else {
      whitePayout = 0;
      blackPayout = winnings;
    }
  } else if (method === 'Resignation') {
    // LOGIC 2: Mocked "Split-D" (Based on Engine Score)
    // Using the example: White winning by 5.2 favors White
    engineScore = 5.2; 
    platformFee = 20; // Fixed fee for resignation as per demo instruction example
    
    if (winner === 'White') {
       whitePayout = ante + (engineScore * 10);
       blackPayout = totalPot - whitePayout - platformFee;
    } else {
       blackPayout = ante + (engineScore * 10);
       whitePayout = totalPot - blackPayout - platformFee;
    }
  } else {
    // Default Draw or Timeout logic
    platformFee = totalPot * 0.15; // Average fee
    const remaining = totalPot - platformFee;
    whitePayout = remaining / 2;
    blackPayout = remaining / 2;
  }

  return {
    isValid: true,
    winner,
    method,
    whitePayout,
    blackPayout,
    platformFee,
    engineScore,
    transactionId: `TXN-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`,
  };
}
