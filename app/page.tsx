'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts';

// ---- Types ----
interface YieldData {
  timestamp: number;
  apy: number;
  tvl: number;
  depositors: number;
}

interface PoolComparison {
  name: string;
  apy: number;
  tvl: number;
  risk: 'Low' | 'Medium' | 'High';
}

interface TopDepositor {
  address: string;
  balance: number;
  share: number;
}

// ---- Mock Data (replace with on-chain RPC calls) ----
function generateMockYieldData(): YieldData[] {
  const data: YieldData[] = [];
  const now = Date.now();
  for (let i = 29; i >= 0; i--) {
    data.push({
      timestamp: now - i * 86400000,
      apy: 4.2 + Math.random() * 2.1,
      tvl: 8_500_000 + Math.random() * 3_000_000,
      depositors: 1240 + Math.floor(Math.random() * 200),
    });
  }
  return data;
}

const mockPools: PoolComparison[] = [
  { name: 'USYC Vault', apy: 5.1, tvl: 10_200_000, risk: 'Low' },
  { name: 'USDC Lending (Aave)', apy: 3.2, tvl: 45_000_000, risk: 'Low' },
  { name: 'EURC/USDC LP', apy: 7.8, tvl: 2_100_000, risk: 'Medium' },
  { name: 'USDC Vault (Yearn)', apy: 4.5, tvl: 18_000_000, risk: 'Low' },
];

const mockDepositors: TopDepositor[] = [
  { address: '0x1234...abcd', balance: 1_250_000, share: 12.3 },
  { address: '0x5678...ef01', balance: 980_000, share: 9.6 },
  { address: '0x9abc...2345', balance: 745_000, share: 7.3 },
  { address: '0xdef0...6789', balance: 520_000, share: 5.1 },
  { address: '0x1111...aaaa', balance: 410_000, share: 4.0 },
];

// ---- Helpers ----
const formatUSD = (v: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);

const formatAPY = (v: number) => `${v.toFixed(2)}%`;

const shortAddr = (a: string) => a;

// ---- Components ----
function MetricCard({ label, value, change }: { label: string; value: string; change?: string }) {
  return (
    <div className="bg-arc-card border border-arc-border rounded-xl p-5 flex flex-col gap-1">
      <span className="text-gray-400 text-sm">{label}</span>
      <span className="text-2xl font-bold">{value}</span>
      {change && <span className={`text-xs ${change.startsWith('+') ? 'text-arc-green' : 'text-arc-red'}`}>{change}</span>}
    </div>
  );
}

// ---- Main Page ----
export default function Home() {
  const [yieldData] = useState<YieldData[]>(() => generateMockYieldData());
  const [selectedPool, setSelectedPool] = useState<string>('ALL');

  const latest = yieldData[yieldData.length - 1];

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-arc-accent">Arc</span>USYC
          </h1>
          <p className="text-gray-400 mt-1">Yield Dashboard — Real-time APY & TVL analytics</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-arc-green animate-pulse" />
          <span className="text-sm text-gray-400">Live · Arc Testnet</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <MetricCard label="Current APY" value={formatAPY(latest.apy)} change="+0.3% this week" />
        <MetricCard label="Total Value Locked" value={formatUSD(latest.tvl)} change="+$1.2M this month" />
        <MetricCard label="Total Depositors" value={latest.depositors.toLocaleString()} change="+42 today" />
        <MetricCard label="30d Avg APY" value={formatAPY(4.8)} change="Stable" />
      </div>

      {/* APY Chart */}
      <div className="bg-arc-card border border-arc-border rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">APY Trend (30 Days)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={yieldData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2d3e" />
            <XAxis
              dataKey="timestamp"
              tickFormatter={(ts) => new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis tickFormatter={(v) => `${v.toFixed(1)}%`} stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{ background: '#1a1d2e', border: '1px solid #2a2d3e', borderRadius: '8px' }}
              labelFormatter={(ts) => new Date(ts as number).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
              formatter={(value: number) => [`${value.toFixed(2)}%`, 'APY']}
            />
            <Line type="monotone" dataKey="apy" stroke="#6366f1" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* TVL Chart */}
      <div className="bg-arc-card border border-arc-border rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">TVL Growth (30 Days)</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={yieldData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2d3e" />
            <XAxis
              dataKey="timestamp"
              tickFormatter={(ts) => new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis tickFormatter={(v) => `$${(v / 1_000_000).toFixed(1)}M`} stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{ background: '#1a1d2e', border: '1px solid #2a2d3e', borderRadius: '8px' }}
              labelFormatter={(ts) => new Date(ts as number).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
              formatter={(value: number) => [formatUSD(value), 'TVL']}
            />
            <Line type="monotone" dataKey="tvl" stroke="#22c55e" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pool Comparison */}
      <div className="bg-arc-card border border-arc-border rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Yield Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-arc-border">
                <th className="text-left py-3 px-2">Pool</th>
                <th className="text-right py-3 px-2">APY</th>
                <th className="text-right py-3 px-2">TVL</th>
                <th className="text-center py-3 px-2">Risk</th>
              </tr>
            </thead>
            <tbody>
              {mockPools.map((pool) => (
                <tr key={pool.name} className="border-b border-arc-border/50 hover:bg-white/5">
                  <td className={`py-3 px-2 ${pool.name === 'USYC Vault' ? 'text-arc-accent font-medium' : ''}`}>
                    {pool.name}
                  </td>
                  <td className="text-right py-3 px-2">{formatAPY(pool.apy)}</td>
                  <td className="text-right py-3 px-2">{formatUSD(pool.tvl)}</td>
                  <td className="text-center py-3 px-2">
                    <span className={`px-2 py-0.5 rounded text-xs ${
                      pool.risk === 'Low' ? 'bg-green-500/20 text-arc-green' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {pool.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Depositors */}
      <div className="bg-arc-card border border-arc-border rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Top Depositors</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-arc-border">
                <th className="text-left py-3 px-2">#</th>
                <th className="text-left py-3 px-2">Address</th>
                <th className="text-right py-3 px-2">Balance</th>
                <th className="text-right py-3 px-2">Share</th>
              </tr>
            </thead>
            <tbody>
              {mockDepositors.map((d, i) => (
                <tr key={d.address} className="border-b border-arc-border/50 hover:bg-white/5">
                  <td className="py-3 px-2 text-gray-400">{i + 1}</td>
                  <td className="py-3 px-2 font-mono text-xs">{d.address}</td>
                  <td className="text-right py-3 px-2">{formatUSD(d.balance)}</td>
                  <td className="text-right py-3 px-2">{d.share.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-500 text-xs">
        <p>ArcUSYC Dashboard · Arc Network (Chain 5042002) · Data updates every 30s</p>
        <p className="mt-1">
          <a href="https://testnet.arcscan.app" target="_blank" rel="noopener" className="text-arc-accent hover:underline">
            Explorer
          </a>
          {' · '}
          <a href="https://rpc.testnet.arc.network" target="_blank" rel="noopener" className="text-arc-accent hover:underline">
            RPC
          </a>
        </p>
      </div>
    </main>
  );
}
