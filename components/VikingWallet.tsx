"use client";

import React from "react";
import {
  Shield,
  Zap,
  Trophy,
  Coins,
  TrendingUp,
  Star,
  Calendar,
  BarChart2,
  Users,
  Sword,
  Target,
  Award,
} from "lucide-react";

// --- SVG Line Chart ---
function EconomyChart() {
  const series = [
    { data: [20, 35, 28, 50, 42, 60, 53, 70], color: "#00d4ff", label: "Income" },
    { data: [15, 22, 18, 30, 27, 38, 32, 42], color: "#ff6b35", label: "Expenses" },
    { data: [8,  18, 24, 38, 48, 52, 63, 78], color: "#ffd700", label: "Invest" },
  ];
  const W = 200, H = 56, MAX = 100;
  const pts = (d: number[]) =>
    d.map((v, i) => `${(i / (d.length - 1)) * W},${H - (v / MAX) * H}`).join(" ");

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-14">
        {series.map((s) => (
          <polyline
            key={s.label}
            points={pts(s.data)}
            fill="none"
            stroke={s.color}
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
      </svg>
      <div className="flex gap-3 mt-1">
        {series.map((s) => (
          <span key={s.label} className="text-[10px]" style={{ color: s.color }}>
            — {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// --- SVG Bar Chart ---
function InsightsChart() {
  const bars = [38, 62, 48, 75, 58, 70, 88];
  const W = 140, H = 48;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-20 h-10 shrink-0">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 21}
          y={H - (h / 100) * H}
          width="15"
          height={(h / 100) * H}
          fill={i === bars.length - 1 ? "#00d4ff" : "#1a3d6b"}
          rx="2"
        />
      ))}
    </svg>
  );
}

// --- QR Code (deterministic pattern) ---
function QRCode() {
  const pattern = [
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,0,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,1,0,1,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,0],
    [0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,1],
    [1,1,0,1,1,0,1,0,1,1,0,0,1,0,1,0,1,1,1,0,1],
    [0,0,1,0,0,1,0,1,0,0,1,1,0,1,0,1,0,0,0,1,0],
    [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
    [0,0,0,0,0,0,0,0,0,1,1,0,0,1,0,0,0,0,0,1,0],
    [1,1,1,1,1,1,1,0,1,0,0,1,1,0,1,0,1,1,0,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,1,1,0,0],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1,0,0,0,1,1],
    [1,0,1,1,1,0,1,0,0,0,0,1,0,0,0,0,1,0,1,0,0],
    [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,0,0,1,0,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,0,1,0,1,0,0,1,0,0],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,0,1,0,1,0,0,1,1],
  ];
  return (
    <div className="bg-white rounded p-1.5 w-fit">
      <svg viewBox="0 0 21 21" width="52" height="52">
        {pattern.map((row, y) =>
          row.map((cell, x) =>
            cell ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#000" /> : null
          )
        )}
      </svg>
    </div>
  );
}

// --- Main Dashboard ---
export default function VikingWallet() {
  return (
    <div
      className="min-h-screen text-white p-5"
      style={{ background: "radial-gradient(ellipse at 50% 0%, #071428 0%, #050a14 70%)" }}
    >
      {/* Header */}
      <div className="text-center mb-6">
        <p className="text-[11px] tracking-[0.3em] text-cyan-600 mb-1">◆ DIGITAL ECONOMY PLATFORM ◆</p>
        <h1 className="text-4xl font-black tracking-widest neon-text text-cyan-400 uppercase">
          Viking Economy
        </h1>
        <p className="text-zinc-500 text-xs tracking-widest mt-1">Ecosystem of Social-Economic Relations</p>
      </div>

      {/* TOP ROW: Aura | Hero Banner | Achievements */}
      <div className="grid grid-cols-4 gap-4 max-w-6xl mx-auto mb-4">

        {/* Aura */}
        <div className="neon-panel p-4 col-span-1">
          <div className="flex items-center gap-1.5 mb-2">
            <Shield className="text-cyan-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-cyan-400 font-bold">AURA</span>
            <span className="text-[9px] text-zinc-500 ml-auto">Digital Reputation</span>
          </div>
          <div className="flex items-baseline gap-2 mb-0.5">
            <span className="text-xl font-bold">Trust: 82</span>
            <div className="flex gap-0.5 mb-0.5">
              {[1, 2, 3].map((i) => (
                <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
          </div>
          <p className="text-[11px] text-zinc-400 mb-2">
            Level: <span className="text-cyan-300 font-semibold">Expert</span>
          </p>
          <div className="w-full bg-zinc-800 rounded-full h-1.5 mb-1">
            <div className="bg-cyan-400 h-1.5 rounded-full neon-bar" style={{ width: "74.2%" }} />
          </div>
          <p className="text-[10px] text-zinc-500 text-right">7420 / 10000</p>
        </div>

        {/* Hero Banner */}
        <div
          className="col-span-2 neon-panel p-5 flex flex-col items-center justify-center text-center relative overflow-hidden"
          style={{ minHeight: "140px" }}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(0,210,255,0.4) 0%, transparent 70%)",
            }}
          />
          <Sword className="text-cyan-400 w-8 h-8 mb-2 opacity-80" />
          <h2 className="text-lg font-black tracking-widest text-cyan-300 neon-text">
            VIKING ECONOMY
          </h2>
          <p className="text-zinc-400 text-[11px] tracking-wider mt-0.5">
            Ecosystem of Digital Economy
          </p>
          <div className="flex gap-2 mt-3 flex-wrap justify-center">
            {["Tokenization", "Decentralization", "Reputation"].map((tag) => (
              <span
                key={tag}
                className="text-[10px] bg-cyan-900/40 border border-cyan-700/50 rounded px-2 py-0.5 text-cyan-300"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-yellow-400">$128,450</span>
            <span className="text-sm text-green-400 font-bold">▲ +32%</span>
          </div>
        </div>

        {/* Achievements */}
        <div className="neon-panel p-4 col-span-1">
          <div className="flex items-center gap-1.5 mb-3">
            <Trophy className="text-yellow-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-yellow-400 font-bold">ACHIEVEMENTS</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: <Target className="w-5 h-5 text-orange-400" />, value: 5,  label: "Goals" },
              { icon: <Trophy className="w-5 h-5 text-yellow-400" />, value: 12, label: "Rewards" },
              { icon: <Sword className="w-5 h-5 text-cyan-400" />,   value: 25, label: "Battles" },
              { icon: <Shield className="w-5 h-5 text-purple-400" />, value: 25, label: "Defense" },
            ].map((a, i) => (
              <div key={i} className="flex flex-col items-center">
                {a.icon}
                <span className="text-base font-black text-cyan-300 mt-0.5">{a.value}</span>
                <span className="text-[10px] text-zinc-500">{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MIDDLE ROW: Metrics | Resources | Tokens | Economy Model */}
      <div className="grid grid-cols-4 gap-4 max-w-6xl mx-auto mb-4">

        {/* My Metrics */}
        <div className="neon-panel p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Zap className="text-cyan-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-cyan-400 font-bold">MY METRICS</span>
          </div>
          <div className="space-y-2.5">
            {[
              { label: "Trained",     value: 78 },
              { label: "Performance", value: "92%" },
              { label: "Battles",     value: 14 },
            ].map((m, i) => (
              <div key={i} className="flex justify-between text-xs">
                <span className="text-zinc-400">◆ {m.label}</span>
                <span className="text-white font-bold">{m.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* My Resources */}
        <div className="neon-panel p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Users className="text-cyan-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-cyan-400 font-bold">MY RESOURCES</span>
          </div>
          <div className="flex justify-around">
            {[
              { icon: <Users className="w-5 h-5 text-cyan-300" />,  value: 128, label: "Contacts" },
              { icon: <Award className="w-5 h-5 text-purple-400" />, value: 6,   label: "Storage" },
              { icon: <Sword className="w-5 h-5 text-orange-400" />, value: 15,  label: "Battles" },
            ].map((r, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                {r.icon}
                <span className="text-sm font-black text-cyan-300">{r.value}</span>
                <span className="text-[10px] text-zinc-500">{r.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* My Tokens */}
        <div className="neon-panel p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Coins className="text-yellow-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-yellow-400 font-bold">MY TOKENS</span>
          </div>
          <div className="space-y-2.5">
            {[
              { name: "VikingCore", amount: 26,     color: "text-yellow-400" },
              { name: "BeautyNet",  amount: 5,      color: "text-cyan-300" },
              { name: "DAO Token",  amount: "1.25K", color: "text-green-400" },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full bg-current shrink-0" style={{ color: t.color === "text-yellow-400" ? "#fbbf24" : t.color === "text-cyan-300" ? "#67e8f9" : "#4ade80" }} />
                <span className="text-zinc-400 flex-1">{t.name}</span>
                <span className={`font-black ${t.color}`}>{t.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Economy Model */}
        <div className="neon-panel p-4">
          <div className="flex items-center gap-1.5 mb-2">
            <TrendingUp className="text-cyan-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-cyan-400 font-bold">ECONOMY MODEL</span>
          </div>
          <EconomyChart />
        </div>
      </div>

      {/* BOTTOM ROW: Digital ID | Gamification | Coordination | Data/Insights */}
      <div className="grid grid-cols-4 gap-4 max-w-6xl mx-auto">

        {/* Digital ID */}
        <div className="neon-panel p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Shield className="text-cyan-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-cyan-400 font-bold">DIGITAL ID</span>
          </div>
          <div className="flex gap-3 items-center mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-600 to-blue-900 border border-cyan-500/50 flex items-center justify-center shrink-0">
              <Sword className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <p className="font-black text-sm leading-tight">Viking Warrior</p>
              <p className="text-[11px] text-zinc-400">Economy Master</p>
              <p className="text-[11px] text-cyan-400 font-mono font-bold">ID: VK-7425</p>
            </div>
          </div>
          <QRCode />
        </div>

        {/* Gamification */}
        <div className="neon-panel p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Star className="text-yellow-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-yellow-400 font-bold">GAMIFICATION</span>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="text-3xl">🏅</div>
            <div>
              <p className="text-2xl font-black text-yellow-400 leading-none">7400</p>
              <p className="text-[11px] text-zinc-400">Viking Points</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-green-900/30 border border-green-700/40 rounded-lg px-3 py-1.5">
            <Coins className="w-3.5 h-3.5 text-green-400" />
            <span className="text-green-400 text-sm font-black">$ +12</span>
            <span className="text-[10px] text-zinc-500">earned today</span>
          </div>
        </div>

        {/* Coordination */}
        <div className="neon-panel p-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Calendar className="text-cyan-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-cyan-400 font-bold">COORDINATION</span>
          </div>
          <div className="space-y-3">
            {[
              { icon: <Users className="w-3.5 h-3.5 text-cyan-400" />,  label: "Team Meeting", detail: "14:00" },
              { icon: <Sword className="w-3.5 h-3.5 text-orange-400" />, label: "Next Battle",  detail: "Sport Club" },
            ].map((e, i) => (
              <div key={i} className="flex items-center gap-2">
                {e.icon}
                <span className="text-xs text-zinc-300 flex-1">{e.label}</span>
                <span className="text-[11px] text-cyan-400 font-bold">{e.detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Data / Insights */}
        <div className="neon-panel p-4">
          <div className="flex items-center gap-1.5 mb-2">
            <BarChart2 className="text-cyan-400 w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest text-cyan-400 font-bold">DATA / INSIGHTS</span>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <p className="text-4xl font-black text-green-400">23%</p>
            <InsightsChart />
          </div>
          <p className="text-[10px] text-zinc-500 mt-1">Economy growth this period</p>
        </div>
      </div>
    </div>
  );
}
