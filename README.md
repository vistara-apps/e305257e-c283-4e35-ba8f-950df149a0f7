# AI B-Roll Foundry

A Base Mini App for creating personalized AI characters and generating custom B-roll clips.

## Features

- 🎨 **AI Character Creation**: Transform your images into unique AI characters
- 🎬 **Custom B-Roll Generation**: Generate high-quality B-roll clips with AI
- 💰 **Gasless Payments**: USDC payments with Coinbase Paymaster sponsorship
- 🔗 **Farcaster Integration**: Native sharing and notifications
- 🎯 **NFT Minting**: Character assets minted on Base

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2)
- **Wallet**: OnchainKit + Coinbase Wallet
- **Social**: Farcaster Mini App SDK
- **Styling**: Tailwind CSS with Coinbase theme
- **Payments**: USDC with gas sponsorship

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
# Add your OnchainKit API key
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/
│   ├── Providers.tsx       # OnchainKit + React Query providers
│   ├── Header.tsx          # App header with wallet connect
│   ├── FileUpload.tsx      # Image upload component
│   ├── CharacterPreview.tsx # Character creation flow
│   └── BRollGenerator.tsx  # B-roll generation interface
├── layout.tsx              # Root layout
├── page.tsx                # Main page
└── globals.css             # Global styles with Coinbase theme

public/
└── .well-known/
    └── farcaster.json      # Mini App manifest
```

## User Flows

### 1. Character Creation
1. Upload image (PFP or custom)
2. Add optional style prompts
3. Pay to mint character NFT
4. Receive notification when ready

### 2. B-Roll Generation
1. Select character
2. Enter scene description
3. Generate preview (low-res)
4. Pay to download high-res
5. Share on Farcaster

## Payment Model

- Character Mint: $0.50 USDC
- B-Roll Preview: $0.25 USDC
- High-Res Download: $0.50 USDC
- Gas fees sponsored by Coinbase Paymaster

## Deployment

Deploy to Vercel or any Next.js-compatible platform:

```bash
npm run build
npm start
```

## License

MIT
