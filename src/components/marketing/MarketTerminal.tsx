"use client";

import { useState, useEffect } from "react";

type TerminalTab = "orderbook" | "volatility" | "yieldcurve";

const tickers = [
  { symbol: "SPX", price: "5,864.20", change: "+0.72%", up: true },
  { symbol: "UST 10Y", price: "4.184%", change: "-2.4 bps", up: false },
  { symbol: "VIX", price: "13.85", change: "-5.10%", up: false },
  { symbol: "EUR/USD", price: "1.0872", change: "+0.24%", up: true },
  { symbol: "GOLD", price: "$2,748.50", change: "+0.88%", up: true },
  { symbol: "BRENT", price: "$74.30", change: "-0.45%", up: false },
];

export default function MarketTerminal() {
  const [activeTab, setActiveTab] = useState<TerminalTab>("orderbook");
  const [pulse, setPulse] = useState(0);
  const [time, setTime] = useState("14:32:08 UTC");

  useEffect(() => {
    const timer = setInterval(() => {
      setPulse((p) => (p + 1) % 100);
      const now = new Date();
      setTime(
        `${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")}:${String(
          now.getUTCSeconds()
        ).padStart(2, "0")} UTC`
      );
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[580px] rounded-xl border border-navy/20 bg-navy text-cream shadow-2xl overflow-hidden transition-all duration-300">
      {/* Terminal Window Header */}
      <div className="flex items-center justify-between border-b border-cream/10 bg-navy-soft/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-slate-light">
            TAPEREAD TERMINAL <span className="text-teal font-semibold">v3.4</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="font-mono text-[10px] uppercase text-emerald-400 tracking-wider">LIVE FEED</span>
          </div>
          <span className="hidden font-mono text-[10px] text-slate-light sm:inline">{time}</span>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex border-b border-cream/10 bg-navy/60 text-[11px] font-mono">
        <button
          type="button"
          onClick={() => setActiveTab("orderbook")}
          className={`flex-1 px-3 py-2.5 text-center transition-all duration-200 cursor-pointer ${
            activeTab === "orderbook"
              ? "border-b-2 border-teal bg-navy text-cream font-medium"
              : "text-slate-light hover:text-cream hover:bg-cream/5"
          }`}
        >
          01 // ORDER BOOK
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("volatility")}
          className={`flex-1 px-3 py-2.5 text-center transition-all duration-200 cursor-pointer ${
            activeTab === "volatility"
              ? "border-b-2 border-cyan bg-navy text-cream font-medium"
              : "text-slate-light hover:text-cream hover:bg-cream/5"
          }`}
        >
          02 // VOL SURFACE
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("yieldcurve")}
          className={`flex-1 px-3 py-2.5 text-center transition-all duration-200 cursor-pointer ${
            activeTab === "yieldcurve"
              ? "border-b-2 border-blue-400 bg-navy text-cream font-medium"
              : "text-slate-light hover:text-cream hover:bg-cream/5"
          }`}
        >
          03 // MACRO RATES
        </button>
      </div>

      {/* Main Interactive Screen */}
      <div className="relative p-5">
        {/* TAB 1: ORDER BOOK MICROSTRUCTURE */}
        {activeTab === "orderbook" && (
          <div className="flex flex-col gap-4 animate-in fade-in duration-300">
            {/* Top Market Metric Bar */}
            <div className="flex items-center justify-between border-b border-cream/10 pb-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-light">INSTRUMENT</span>
                <div className="font-display text-[17px] font-medium text-cream flex items-center gap-2">
                  E-mini S&P 500 <span className="font-mono text-[12px] text-teal font-normal">(ESM6)</span>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-light">LAST PRICE</span>
                <div className="font-mono text-[17px] font-bold text-emerald-400">
                  5,864.25 <span className="text-[11px] font-normal text-emerald-300">(+0.72%)</span>
                </div>
              </div>
            </div>

            {/* Candlestick & Liquidity Microstructure Display */}
            <div className="relative h-[180px] w-full overflow-hidden rounded bg-navy-soft/60 p-2 border border-cream/5">
              {/* Subtle Grid Lines */}
              <div className="absolute inset-0 grid grid-rows-4 grid-cols-6 pointer-events-none opacity-10">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="border-r border-b border-cream" />
                ))}
              </div>

              {/* Candlesticks SVG */}
              <svg viewBox="0 0 480 150" className="h-full w-full" preserveAspectRatio="none">
                <line x1="0" y1="40" x2="480" y2="40" stroke="#F5F3EE" strokeOpacity="0.08" strokeDasharray="3 3" />
                <line x1="0" y1="80" x2="480" y2="80" stroke="#F5F3EE" strokeOpacity="0.08" strokeDasharray="3 3" />
                <line x1="0" y1="120" x2="480" y2="120" stroke="#F5F3EE" strokeOpacity="0.08" strokeDasharray="3 3" />

                {/* Candle 1 (Green) */}
                <line x1="30" y1="95" x2="30" y2="135" stroke="#10B981" strokeWidth="1.2" />
                <rect x="22" y="105" width="16" height="22" fill="#10B981" rx="1" />

                {/* Candle 2 (Red) */}
                <line x1="75" y1="88" x2="75" y2="122" stroke="#EF4444" strokeWidth="1.2" />
                <rect x="67" y="98" width="16" height="18" fill="#EF4444" rx="1" />

                {/* Candle 3 (Green) */}
                <line x1="120" y1="70" x2="120" y2="110" stroke="#10B981" strokeWidth="1.2" />
                <rect x="112" y="80" width="16" height="24" fill="#10B981" rx="1" />

                {/* Candle 4 (Green) */}
                <line x1="165" y1="52" x2="165" y2="92" stroke="#10B981" strokeWidth="1.2" />
                <rect x="157" y="60" width="16" height="26" fill="#10B981" rx="1" />

                {/* Candle 5 (Red Pullback) */}
                <line x1="210" y1="62" x2="210" y2="98" stroke="#EF4444" strokeWidth="1.2" />
                <rect x="202" y="70" width="16" height="16" fill="#EF4444" rx="1" />

                {/* Candle 6 (Green Surge) */}
                <line x1="255" y1="40" x2="255" y2="82" stroke="#10B981" strokeWidth="1.2" />
                <rect x="247" y="48" width="16" height="28" fill="#10B981" rx="1" />

                {/* Candle 7 (Consolidation) */}
                <line x1="300" y1="36" x2="300" y2="68" stroke="#10B981" strokeWidth="1.2" />
                <rect x="292" y="42" width="16" height="18" fill="#10B981" rx="1" />

                {/* Candle 8 (Breakout) */}
                <line x1="345" y1="20" x2="345" y2="58" stroke="#10B981" strokeWidth="1.2" />
                <rect x="337" y="24" width="16" height="26" fill="#10B981" rx="1" />

                {/* Candle 9 (Active Ticking) */}
                <line x1="390" y1="12" x2="390" y2="44" stroke="#10B981" strokeWidth="1.5" />
                <rect
                  x="382"
                  y={18 + (pulse % 3)}
                  width="16"
                  height={20 - (pulse % 2)}
                  fill="#0D9488"
                  className="transition-all duration-500"
                  rx="1"
                />

                {/* VWAP Trendline */}
                <path
                  d="M10 120 Q 140 92, 260 58 T 460 22"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                  strokeDasharray="2 3"
                />

                {/* Level II Bid Depth Fill */}
                <path
                  d="M400 150 L400 30 Q440 28, 480 20 L480 150 Z"
                  fill="url(#depthGradient)"
                  opacity="0.35"
                />

                <defs>
                  <linearGradient id="depthGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute right-3 top-3 rounded bg-navy/80 px-2 py-1 border border-cyan/30 text-[10px] font-mono text-cyan flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                VWAP 5,851.40
              </div>
            </div>

            {/* Microstructure Metrics Gauge */}
            <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
              <div className="rounded border border-cream/10 bg-navy-soft/40 p-2">
                <span className="text-slate-light text-[9px] uppercase">ORDER FLOW IMBALANCE</span>
                <div className="text-emerald-400 font-semibold mt-0.5">+68.4% BID SIDE</div>
              </div>
              <div className="rounded border border-cream/10 bg-navy-soft/40 p-2">
                <span className="text-slate-light text-[9px] uppercase">EFFECTIVE SPREAD</span>
                <div className="text-cream font-semibold mt-0.5">0.25 PTS ($12.50)</div>
              </div>
              <div className="rounded border border-cream/10 bg-navy-soft/40 p-2">
                <span className="text-slate-light text-[9px] uppercase">INSTITUTIONAL DELTA</span>
                <div className="text-teal font-semibold mt-0.5">+4,820 CONTRACTS</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: VOLATILITY SURFACE & SKEW */}
        {activeTab === "volatility" && (
          <div className="flex flex-col gap-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between border-b border-cream/10 pb-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-light">ASSET CLASS</span>
                <div className="font-display text-[17px] font-medium text-cream flex items-center gap-2">
                  SPX Volatility Surface <span className="font-mono text-[12px] text-cyan font-normal">(30D / 60D / 90D)</span>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-light">ATM 30D IV</span>
                <div className="font-mono text-[17px] font-bold text-cyan">13.85%</div>
              </div>
            </div>

            {/* Volatility Smile Curve Chart */}
            <div className="relative h-[180px] w-full overflow-hidden rounded bg-navy-soft/60 p-2 border border-cream/5">
              <svg viewBox="0 0 480 150" className="h-full w-full" preserveAspectRatio="none">
                <line x1="0" y1="40" x2="480" y2="40" stroke="#F5F3EE" strokeOpacity="0.08" strokeDasharray="3 3" />
                <line x1="0" y1="80" x2="480" y2="80" stroke="#F5F3EE" strokeOpacity="0.08" strokeDasharray="3 3" />
                <line x1="0" y1="120" x2="480" y2="120" stroke="#F5F3EE" strokeOpacity="0.08" strokeDasharray="3 3" />

                {/* 30D Skew Curve */}
                <path
                  d="M20 30 C 100 50, 180 110, 240 115 C 320 120, 390 105, 460 90"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                />
                {/* 60D Skew Curve */}
                <path
                  d="M20 48 C 100 64, 180 102, 240 106 C 320 110, 390 98, 460 84"
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="1.8"
                  strokeDasharray="4 2"
                />
                {/* 90D Skew Curve */}
                <path
                  d="M20 62 C 100 76, 180 96, 240 98 C 320 102, 390 92, 460 80"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="1.2"
                  strokeOpacity="0.8"
                />

                <circle cx="240" cy="115" r="4" fill="#0284C7" />
                <circle cx="90" cy="55" r="3.5" fill="#EF4444" />
                <circle cx="390" cy="105" r="3.5" fill="#10B981" />
              </svg>

              <div className="absolute left-3 top-3 rounded bg-navy/80 px-2 py-1 text-[10px] font-mono text-red-400 border border-red-500/20">
                25D Put Skew: +6.4%
              </div>
              <div className="absolute right-3 bottom-3 rounded bg-navy/80 px-2 py-1 text-[10px] font-mono text-slate-light border border-cream/10">
                ATM Strike: 5,860
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
              <div className="rounded border border-cream/10 bg-navy-soft/40 p-2">
                <span className="text-slate-light text-[9px] uppercase">SKEW REGIME</span>
                <div className="text-cyan font-semibold mt-0.5">STEEP DOWNSIDE</div>
              </div>
              <div className="rounded border border-cream/10 bg-navy-soft/40 p-2">
                <span className="text-slate-light text-[9px] uppercase">TERM STRUCTURE</span>
                <div className="text-teal font-semibold mt-0.5">CONTANGO (NORMAL)</div>
              </div>
              <div className="rounded border border-cream/10 bg-navy-soft/40 p-2">
                <span className="text-slate-light text-[9px] uppercase">PORTFOLIO VEGA</span>
                <div className="text-blue-400 font-semibold mt-0.5">-$14,200 / 1% VOL</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MACRO YIELD CURVE & RATES */}
        {activeTab === "yieldcurve" && (
          <div className="flex flex-col gap-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between border-b border-cream/10 pb-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-light">BENCHMARK</span>
                <div className="font-display text-[17px] font-medium text-cream flex items-center gap-2">
                  US Treasury Curve <span className="font-mono text-[12px] text-blue-400 font-normal">(3M to 30Y)</span>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-light">2Y/10Y SPREAD</span>
                <div className="font-mono text-[17px] font-bold text-emerald-400">+14.2 bps</div>
              </div>
            </div>

            {/* Yield Curve SVG */}
            <div className="relative h-[180px] w-full overflow-hidden rounded bg-navy-soft/60 p-2 border border-cream/5">
              <svg viewBox="0 0 480 150" className="h-full w-full" preserveAspectRatio="none">
                <line x1="0" y1="40" x2="480" y2="40" stroke="#F5F3EE" strokeOpacity="0.08" strokeDasharray="3 3" />
                <line x1="0" y1="80" x2="480" y2="80" stroke="#F5F3EE" strokeOpacity="0.08" strokeDasharray="3 3" />
                <line x1="0" y1="120" x2="480" y2="120" stroke="#F5F3EE" strokeOpacity="0.08" strokeDasharray="3 3" />

                <path
                  d="M30 40 C 90 44, 150 78, 220 86 C 290 92, 370 70, 450 56"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="2.5"
                />

                <circle cx="30" cy="40" r="3.5" fill="#3B82F6" />
                <circle cx="110" cy="54" r="3.5" fill="#3B82F6" />
                <circle cx="220" cy="86" r="4.5" fill="#10B981" />
                <circle cx="330" cy="78" r="3.5" fill="#3B82F6" />
                <circle cx="450" cy="56" r="3.5" fill="#0D9488" />
              </svg>

              <div className="absolute left-3 bottom-3 rounded bg-navy/80 px-2 py-1 text-[10px] font-mono text-slate-light border border-cream/10">
                3M: 4.82% • 2Y: 4.04% • 10Y: 4.18% • 30Y: 4.46%
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
              <div className="rounded border border-cream/10 bg-navy-soft/40 p-2">
                <span className="text-slate-light text-[9px] uppercase">DISINVERSION</span>
                <div className="text-emerald-400 font-semibold mt-0.5">BULL STEEPENING</div>
              </div>
              <div className="rounded border border-cream/10 bg-navy-soft/40 p-2">
                <span className="text-slate-light text-[9px] uppercase">FED FUNDS EXPECTED</span>
                <div className="text-cream font-semibold mt-0.5">3.75% BY DEC</div>
              </div>
              <div className="rounded border border-cream/10 bg-navy-soft/40 p-2">
                <span className="text-slate-light text-[9px] uppercase">BREAKEVEN INFLATION</span>
                <div className="text-cyan font-semibold mt-0.5">2.28% (10Y TIPS)</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Real-time Ticker Ribbon */}
      <div className="border-t border-cream/10 bg-navy-soft/90 px-4 py-2.5">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar font-mono text-[10.5px]">
          {tickers.map((t) => (
            <div key={t.symbol} className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
              <span className="text-slate-light font-medium">{t.symbol}</span>
              <span className="text-cream">{t.price}</span>
              <span className={t.up ? "text-emerald-400" : "text-red-400"}>{t.change}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
