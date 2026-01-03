'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { calculateSettlement, type SettlementResult } from '@/lib/settlement-engine';

export default function Dashboard() {
  const [pgn, setPgn] = useState('');
  const [ante, setAnte] = useState(100);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SettlementResult | null>(null);

  const handleAnalyze = async () => {
    if (!pgn) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await calculateSettlement(pgn, ante);
      setResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  const loadCase1 = () => {
    setPgn(`[Event "Demo Game 1"]
[Site "PayCheckMates"]
[Date "2026.01.03"]
[Round "1"]
[White "Alice"]
[Black "Bob"]
[Result "1-0"]

1. e4 e5 2. Bc4 Bc5 3. Qh5 Nf6 4. Qxf7# 1-0`);
  };

  const loadCase2 = () => {
    setPgn(`[Event "Demo Game 2"]
[Site "PayCheckMates"]
[White "Alice"]
[Black "Bob"]
[Result "1-0"]
[Termination "Bob Resigns"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 1-0`);
  };

  const loadCase3 = () => {
    setPgn(`[Event "Demo Game 3"]
[Site "PayCheckMates"]
[White "Alice"]
[Black "Bob"]
[Result "0-1"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 4. Nxe5 Qg5 5. Nxf7 Qxg2 6. Rf1 Qxe4+ 7. Be2 Nf3# 0-1`);
  };

  const loadCase4 = () => {
    setPgn(`[Event "Demo Game 4"]
[Site "PayCheckMates"]
[White "Alice"]
[Black "Bob"]
[Result "0-1"]
[Termination "Alice Resigns"]

1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 0-1`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-8 font-sans selection:bg-cyan-500/30">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex items-center justify-between border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Chess Settlement <span className="text-cyan-400">Arbiter</span></h1>
            <p className="text-slate-400 mt-1">Automated Financial Settlement Layer & Game Clearinghouse</p>
          </div>
          <Badge variant="outline" className="border-cyan-500/50 text-cyan-400 px-3 py-1">
            v0.1.0-alpha
          </Badge>
        </header>

        {/* Stats Bar */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-slate-900/50 border-slate-800 p-4">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Total Value Locked</p>
            <p className="text-2xl font-mono text-cyan-400">$14,020.00</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-4">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Settlements Processed</p>
            <p className="text-2xl font-mono text-white">1,284</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-4">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Arbiter Trust Score</p>
            <p className="text-2xl font-mono text-emerald-400">99.9%</p>
          </Card>
        </section>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <section className="space-y-6">
            <Card className="bg-slate-900 border-slate-800 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-slate-100">Game Ingestion</CardTitle>
                <CardDescription className="text-slate-400">Paste the PGN of the completed game below.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ante" className="text-slate-300">Ante (USD)</Label>
                    <input
                      id="ante"
                      type="number"
                      className="w-full bg-slate-950 border-slate-700 text-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                      value={ante}
                      onChange={(e) => setAnte(Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2 flex flex-col justify-end">
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" onClick={loadCase1} className="text-[10px] border-slate-700 h-7">W. Mate</Button>
                      <Button variant="outline" size="sm" onClick={loadCase2} className="text-[10px] border-slate-700 h-7">W. Resign</Button>
                      <Button variant="outline" size="sm" onClick={loadCase3} className="text-[10px] border-slate-700 h-7">B. Mate</Button>
                      <Button variant="outline" size="sm" onClick={loadCase4} className="text-[10px] border-slate-700 h-7">B. Resign</Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pgn" className="text-slate-300">PGN Data</Label>
                  <Textarea
                    id="pgn"
                    placeholder={`[Event "FIDE World Cup"]\n[Site "Baku"]\n...`}
                    className="h-64 font-mono text-sm bg-slate-950 border-slate-700 text-slate-300 focus-visible:ring-cyan-500/50"
                    value={pgn}
                    onChange={(e) => setPgn(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold"
                    onClick={handleAnalyze}
                    disabled={loading || !pgn}
                  >
                    {loading ? 'Analyzing...' : 'Process Settlement'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Output Section */}
          <section className="space-y-6">
            {loading ? (
               <Card className="bg-slate-900 border-slate-800 shadow-xl animate-pulse">
                 <CardHeader>
                   <Skeleton className="h-8 w-1/2 bg-slate-800 mb-2" />
                   <Skeleton className="h-4 w-3/4 bg-slate-800" />
                 </CardHeader>
                 <CardContent className="space-y-4">
                   <Skeleton className="h-32 w-full bg-slate-800" />
                   <Skeleton className="h-10 w-full bg-slate-800" />
                 </CardContent>
               </Card>
            ) : result ? (
              <Card className="bg-slate-900 border-slate-800 shadow-xl overflow-hidden">
                <div className={`h-2 w-full ${result.isValid ? 'bg-cyan-500' : 'bg-red-500'}`} />
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-white text-xl">Settlement Report</CardTitle>
                      <CardDescription className="text-slate-400 font-mono text-xs mt-1">TXN: {result.transactionId}</CardDescription>
                    </div>
                    {result.isValid ? (
                      <Badge className="bg-cyan-900/50 text-cyan-300 border-cyan-700 hover:bg-cyan-900/70">Success</Badge>
                    ) : (
                      <Badge variant="destructive">Failed</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!result.isValid ? (
                    <div className="p-4 bg-red-950/30 border border-red-900/50 rounded-md text-red-200 text-sm">
                      {result.error}
                    </div>
                  ) : (
                    <>
                      {/* Game Outcome */}
                      <div className="grid grid-cols-2 gap-4">
                         <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                           <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Winner</p>
                           <p className="text-lg font-medium text-white">{result.winner}</p>
                         </div>
                         <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                           <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Method</p>
                           <p className="text-lg font-medium text-white">{result.method}</p>
                         </div>
                      </div>

                      {/* Financials */}
                      <div className="rounded-lg border border-slate-800 overflow-hidden">
                        <Table>
                          <TableHeader className="bg-slate-950">
                            <TableRow className="border-slate-800 hover:bg-slate-950">
                              <TableHead className="text-slate-400">Party</TableHead>
                              <TableHead className="text-right text-slate-400">Allocation</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <TableRow className="border-slate-800 hover:bg-slate-800/50">
                              <TableCell className="font-medium text-slate-200">White</TableCell>
                              <TableCell className="text-right text-emerald-400 font-mono">{formatCurrency(result.whitePayout)}</TableCell>
                            </TableRow>
                            <TableRow className="border-slate-800 hover:bg-slate-800/50">
                              <TableCell className="font-medium text-slate-200">Black</TableCell>
                              <TableCell className="text-right text-emerald-400 font-mono">{formatCurrency(result.blackPayout)}</TableCell>
                            </TableRow>
                            <TableRow className="border-slate-800 hover:bg-slate-800/50 bg-slate-950/30">
                              <TableCell className="font-medium text-slate-400">Platform Fee</TableCell>
                              <TableCell className="text-right text-slate-400 font-mono">{formatCurrency(result.platformFee)}</TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </div>

                      {/* Mock Engine Analysis */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-400">Engine Evaluation (Mock)</span>
                          <span className={`font-mono font-bold ${result.engineScore! > 0 ? 'text-white' : 'text-slate-300'}`}>
                            {result.engineScore! > 0 ? '+' : ''}{result.engineScore}
                          </span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                           {/* Simple visual bar for eval */}
                           <div 
                             className="h-full bg-cyan-500 transition-all duration-1000"
                             style={{ 
                               width: `${Math.min(Math.max((result.engineScore! + 10) / 20 * 100, 0), 100)}%`
                             }}
                           />
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-800 rounded-xl text-slate-500">
                Awaiting Game Data...
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
