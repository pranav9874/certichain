# CertiChain – Decentralized Certificate Verification System

CertiChain is a production-ready PWA that enables educational institutes to issue tamper-proof certificates as ERC-721 NFTs on the Polygon blockchain.

## Features
- **Institutes**: Mint certificate NFTs with IPFS metadata.
- **Students**: Manage and share verified credentials via a decentralized wallet.
- **Recruiters**: Instantly verify certificate authenticity using blockchain proof.
- **PWA**: Installable on mobile/desktop with offline support for certificate listing.

## Tech Stack
- **Frontend**: React (Vite), TypeScript, TailwindCSS, Motion.
- **Blockchain**: Ethers.js, Solidity (ERC-721), Polygon Amoy.
- **Storage**: IPFS (Pinata).
- **Service Worker**: Workbox (Vite PWA Plugin).

## Prerequisites
1. **MetaMask**: Install the browser extension.
2. **Polygon Amoy**: Add the network to MetaMask (Chain ID: 80002).
3. **Pinata API Key**: Get keys from [pinata.cloud](https://pinata.cloud/).

## Setup Instructions
1. Clone the repository.
2. Create a `.env` file based on `.env.example`.
3. Add your `VITE_PINATA_API_KEY` and `VITE_PINATA_API_SECRET`.
4. Deploy the smart contract (see below) and add `VITE_CONTRACT_ADDRESS`.
5. Run `npm install` and `npm run dev`.

## Smart Contract Deployment (Hardhat)
```bash
# 1. Install dependencies
npm install

# 2. Compile contract
npx hardhat compile

# 3. Deploy to Amoy (ensure PRIVATE_KEY is in .env)
npx hardhat run scripts/deploy.ts --network amoy
```

## Testing Guide
1. **Connect Wallet**: Use MetaMask to connect to the Polygon Amoy testnet.
2. **Issue**: Go to the Institute page, fill the form, and upload a PDF. Confirm the transaction in MetaMask.
3. **View**: Go to the Student page. The newly minted NFT should appear in the list.
4. **Verify**: Click 'Share Link' or copy the Token ID. Go to the Verify page and enter the ID to see the 'Valid' status and record details.
5. **Offline**: Disable internet. The Student dashboard should still load previously fetched certificates from localStorage.

## Security
- Minting is restricted to the contract owner (Institute).
- Metadata is immutable on IPFS.
- IDs are validated before verification.
