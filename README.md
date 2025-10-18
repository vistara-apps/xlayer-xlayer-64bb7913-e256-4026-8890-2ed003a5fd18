# DesignForge AI - X Layer dApp

Immutable AI-driven design generation and IP protection on X Layer.

## Features

- **AI Model Marketplace**: Access specialized generative AI models with transparent execution
- **Immutable IP Protection**: Mint designs as NFTs with timestamped proof of ownership
- **Manufacturing Validation**: Validate designs against real-time manufacturing constraints
- **Component Tracking**: Track tokenized components from design to production

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet connection
- Viem for blockchain interactions
- Tailwind CSS for styling
- TypeScript

## X Layer Integration

- Chain ID: 196
- RPC: https://rpc.xlayer.tech
- Native Token: OKB
- Explorer: https://www.okx.com/explorer/xlayer

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Smart Contracts

Before using the dApp, deploy the following smart contracts to X Layer:

1. AIModelMarketplace
2. DesignNFT
3. ManufacturingValidation

Update the contract addresses in `lib/contracts.ts` after deployment.

## Wallet Connection

The dApp supports:
- OKX Wallet (recommended)
- Any injected wallet provider

Make sure you're connected to X Layer (Chain ID: 196) to use all features.

## License

MIT
