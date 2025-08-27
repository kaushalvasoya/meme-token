# MemeToken Presale (Full Stack)

## Stacks
- Contracts: Solidity, Hardhat, TypeScript
- Frontend: Next.js 14, Tailwind, wagmi, viem, Reown AppKit
- Tests: Hardhat + Vitest
- CI/CD: GitHub Actions
- Hosting: Vercel

## Quickstart
```bash
# Contracts
cd contracts
npm install
npx hardhat compile
npx hardhat run --network mainnet scripts/deploy.ts

# Frontend
cd ../frontend
npm install
npm run dev
