import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function VikingWallet() {
  const data = {
    total: 128450,
    growth: 32,
    aura: 87,
    network: 1240,
    assets: 12,
    earned: [
      { year: 2018, value: 0 },
      { year: 2020, value: 12000 },
      { year: 2022, value: 45000 },
      { year: 2024, value: 90000 },
      { year: 2026, value: 128450 }
    ],
    roles: [
      { name: "Provider", percent: 45 },
      { name: "Creator", percent: 30 },
      { name: "Investor", percent: 25 }
    ],
    tokens: [
      { name: "BeautyNet", active: true },
      { name: "Scanerbon", active: true },
      { name: "DAO District", active: false },
      { name: "Viking Core", active: false }
    ]
  };

  return (
    <div className="p-6 grid gap-6 bg-black text-white min-h-screen">
      {/* HERO */}
      <Card className="bg-zinc-900">
        <CardContent className="p-6 text-center">
          <h1 className="text-3xl font-bold">Total Economy</h1>
          <p className="text-5xl mt-2">${data.total.toLocaleString()}</p>
          <p className="text-green-400 mt-2">+{data.growth}% growth</p>
        </CardContent>
      </Card>

      {/* 3 CORE BLOCKS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-purple-900">
          <CardContent className="p-4">
            <h2 className="text-sm font-semibold tracking-widest text-purple-200 mb-1">AURA</h2>
            <p className="text-2xl font-bold mb-2">{data.aura}/100</p>
            <Progress value={data.aura} />
          </CardContent>
        </Card>

        <Card className="bg-blue-900">
          <CardContent className="p-4">
            <h2 className="text-sm font-semibold tracking-widest text-blue-200 mb-1">NETWORK</h2>
            <p className="text-2xl font-bold">{data.network.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card className="bg-yellow-700 text-black">
          <CardContent className="p-4">
            <h2 className="text-sm font-semibold tracking-widest text-yellow-900 mb-1">ASSETS</h2>
            <p className="text-2xl font-bold">{data.assets}</p>
          </CardContent>
        </Card>
      </div>

      {/* EARNED */}
      <Card className="bg-zinc-900">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-3">Earned Since 2018</h2>
          <div className="space-y-1">
            {data.earned.map((e, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-zinc-400">{e.year}</span>
                <span className="font-medium">${e.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ROLES */}
      <Card className="bg-zinc-900">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-3">Income by Role</h2>
          <div className="space-y-3">
            {data.roles.map((r, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{r.name}</span>
                  <span>{r.percent}%</span>
                </div>
                <Progress value={r.percent} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* TOKENS */}
      <Card className="bg-zinc-900">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-3">Access Tokens</h2>
          <div className="grid grid-cols-2 gap-2">
            {data.tokens.map((t, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl text-sm font-medium ${
                  t.active ? "bg-green-700 text-white" : "bg-zinc-700 text-zinc-400"
                }`}
              >
                {t.name}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* NEXT ROLE */}
      <Card className="bg-zinc-900">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-1">Next Role</h2>
          <p className="text-zinc-300 mb-2">Creator → Owner</p>
          <ul className="text-sm text-zinc-400 space-y-1">
            <li>- Add 3 assets</li>
            <li>- +20 connections</li>
            <li>- Launch 1 project</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
