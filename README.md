# ArcUSYC — Yield Dashboard

Real-time APY, TVL, and depositor analytics for USYC stablecoin on **Arc Network** (Chain 5042002).

## Features

- **Real-time APY** tracking with 30-day trend chart
- **TVL Growth** visualization
- **Yield Comparison** — USYC vs Aave, Yearn, LP pools
- **Top Depositors** leaderboard
- Dark-themed, responsive dashboard

## Stack

- **Next.js 14** (static export)
- **Recharts** for data visualization
- **Tailwind CSS** for styling
- **Viem** for on-chain data (WIP)

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # Static export to /out
```

## Arc Network

| Config | Value |
|--------|-------|
| Chain ID | 5042002 |
| RPC | https://rpc.testnet.arc.network |
| Explorer | https://testnet.arcscan.app |
| Gas Token | USDC (6 decimals) |

## Roadmap

- [ ] On-chain data via Viem RPC calls
- [ ] Wallet connect (wagmi)
- [ ] Deposit/withdraw interface
- [ ] Withdrawal queue visualization

## License

MIT
