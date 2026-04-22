export interface LessonSection {
  heading: string;
  body: string;
  icon: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  sections: LessonSection[];
  keyFacts: string[];
  didYouKnow?: string;
  questions: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  web3Task?: {
    type: 'swap' | 'mint' | 'sign' | 'deploy' | 'stake' | 'transfer' | 'blockchain-integrity' | 'check-balance' | 'check-hela-connection' | 'check-hela-faucet' | 'install-metamask' | 'send-to-self' | 'wallet-address' | 'wallet-create-connect';
    title: string;
    description: string;
    steps: string[];
  };
}

export const lessons: Lesson[] = [
  // BASICS PHASE
  {
    id: 'intro-to-web3',
    title: 'What is Web3?',
    description: 'Understand the evolution of the internet.',
    content: 'Web3 is the next generation of the internet, where users have ownership of their data and digital assets through blockchain technology.',
    sections: [
      { icon: '🌐', heading: 'Web1 — The Read-Only Internet', body: 'Early internet (1990s) was static. Websites were like digital brochures — you could only read, not interact or create. There was no logging in, no comments, no personalization.' },
      { icon: '✍️', heading: 'Web2 — Read & Write, But Owned by Companies', body: 'Social media, apps, and platforms let users create content — but companies like Google, Meta, and Twitter own your data and profit from it. You are the product.' },
      { icon: '🔗', heading: 'Web3 — Read, Write, and OWN', body: 'Web3 shifts control back to users using blockchain. Your assets, identity, and data are stored on a decentralized network — not on a company\'s server. No single entity can delete or censor you.' },
      { icon: '🛡️', heading: 'Why Decentralization Matters', body: 'When data is spread across thousands of computers (nodes), no single government or corporation can shut it down or alter it. This makes Web3 censorship-resistant and always available.' },
    ],
    keyFacts: [
      'Web3 is built on blockchain — a public ledger shared across thousands of computers.',
      'Users hold their own private keys, meaning no one can freeze or take your assets.',
      'Smart contracts replace intermediaries like banks and lawyers with code.',
      'NFTs and cryptocurrencies are examples of Web3 digital assets you truly own.',
    ],
    didYouKnow: 'The term "Web3" was coined by Ethereum co-founder Gavin Wood in 2014, before most people had even heard of blockchain!',
    questions: [
      {
        question: 'What is the primary difference between Web2 and Web3?',
        options: ['Web3 is faster than Web2', 'Web3 is decentralized and user-owned', 'Web2 has no databases', 'Web3 requires a mouse'],
        correctIndex: 1,
        explanation: 'Web3 emphasizes decentralization and user ownership through blockchain.'
      },
      {
        question: 'Which of these is a key benefit of Web3?',
        options: ['Centralized control', 'User ownership of assets', 'No internet access', 'Offline-only features'],
        correctIndex: 1,
        explanation: 'Web3 gives users true ownership of their digital assets.'
      },
      {
        question: 'What technology powers Web3?',
        options: ['Relational Databases', 'Blockchain', 'Cloud Computing', 'None'],
        correctIndex: 1,
        explanation: 'Blockchain technology is the foundation of Web3.'
      },
      {
        question: 'How do you access Web3?',
        options: ['Via a regular browser', 'Through special hardware only', 'Using Web3-enabled browsers or extensions', 'It is not accessible'],
        correctIndex: 2,
        explanation: 'Most users interact with Web3 via browser extensions like MetaMask.'
      },
      {
        question: 'Which of the following is considered an asset in Web3?',
        options: ['Password', 'Username', 'Cryptocurrency and NFTs', 'A domain name'],
        correctIndex: 2,
        explanation: 'Cryptocurrencies and NFTs are primary assets in Web3.'
      }
    ],
    web3Task: {
      type: 'install-metamask',
      title: 'Install MetaMask',
      description: 'Check if you have the essential Web3 wallet installed.',
      steps: ['Ensure browser extension is installed', 'Verify MetaMask icon visibility', 'Click "Verify"']
    }
  },

  {
    id: 'wallets-101',
    title: 'Digital Wallets',
    description: 'Learn how to store and manage assets.',
    content: 'A digital wallet stores your private keys, which allow you to authorize transactions and access your assets on the blockchain.',
    sections: [
      { icon: '👛', heading: 'What Is a Crypto Wallet?', body: 'Unlike a physical wallet that holds cash, a crypto wallet doesn\'t store coins — it stores your private keys. These keys prove you own assets on the blockchain and let you authorize transactions.' },
      { icon: '🔑', heading: 'Public vs Private Keys', body: 'Your public key is like your bank account number — share it freely to receive funds. Your private key is like your PIN — never share it. Together they form a key pair that secures your identity on-chain.' },
      { icon: '🌡️', heading: 'Hot Wallets vs Cold Wallets', body: 'Hot wallets are connected to the internet (MetaMask, Coinbase Wallet) — convenient but vulnerable. Cold wallets are offline hardware devices (Ledger, Trezor) — harder to use but far more secure.' },
      { icon: '🔐', heading: 'Custodial vs Non-Custodial', body: 'Custodial wallets mean a company holds your keys — you trust them. Non-custodial wallets mean YOU control your keys. True Web3 ownership requires non-custodial wallets.' },
    ],
    keyFacts: [
      'A wallet address is a hashed version of your public key, typically 42 characters starting with 0x.',
      'You can have unlimited wallet addresses — many users create separate ones for privacy.',
      'Losing your private key = permanent loss of funds. There is no password recovery.',
      'MetaMask is the most popular browser-based hot wallet with over 30 million users.',
    ],
    didYouKnow: 'The first Bitcoin transaction was made in 2009 by Satoshi Nakamoto — using no wallet app, just raw command-line tools!',
    questions: [
      {
        question: 'What is stored inside a Web3 wallet?',
        options: ['Physical coins', 'Private keys', 'Credit cards', 'Only your username'],
        correctIndex: 1,
        explanation: 'Wallets store private keys that allow you to sign transactions.'
      },
      {
        question: 'What are private keys used for?',
        options: ['Storing photos', 'Signing transactions', 'Deleting data', 'Mining coins'],
        correctIndex: 1,
        explanation: 'Private keys are the digital signatures that authorize transactions.'
      },
      {
        question: 'What happens if you lose your private key?',
        options: ['Your password resets', 'You lose access to your funds', 'Someone else sends it', 'Your identity changes'],
        correctIndex: 1,
        explanation: 'Losing your private key means permanently losing your funds.'
      },
      {
        question: 'Are there different types of wallets?',
        options: ['No, they are all the same', 'Yes, hardware and software wallets', 'Only mobile wallets', 'Only physical ones'],
        correctIndex: 1,
        explanation: 'There are various types, such as hot (software) and cold (hardware) wallets.'
      },
      {
        question: 'What is a hot wallet?',
        options: ['A wallet connected to the internet', 'A wallet stored offline', 'A physical device', 'A paper slip'],
        correctIndex: 0,
        explanation: 'Hot wallets are connected to the internet, making them convenient but riskier.'
      }
    ],
    web3Task: {
      type: 'wallet-create-connect',
      title: 'Connect Wallet',
      description: 'Create or connect your wallet to our app.',
      steps: ['Click "Connect Wallet"', 'Approve in MetaMask', 'See connected address']
    }
  },
  {
    id: 'private-keys-security',
    title: 'Private Keys & Mnemonic Phrases',
    description: 'The root of your security.',
    content: 'Your private key is like your password to the safe. Your mnemonic phrase (seed phrase) is a set of 12-24 words that generates your keys.',
    sections: [
      { icon: '🗝️', heading: 'What Is a Private Key?', body: 'A private key is a 256-bit number used to sign transactions mathematically. It proves ownership without revealing itself. It looks like: 0x4c0883a69103... — long, random, and irreplaceable.' },
      { icon: '📝', heading: 'Seed Phrases (Mnemonic Phrases)', body: 'BIP-39 converts complex keys into 12 or 24 common English words (e.g. "apple orbit fence..."). This phrase regenerates ALL your wallet keys. Store it offline, never digitally.' },
      { icon: '🚫', heading: 'Never Share — Ever', body: 'No legitimate service will ever ask for your seed phrase. Anyone who has it has FULL control of your assets. Scammers pose as support agents to steal it. Treat it like your life savings.' },
      { icon: '🧊', heading: 'Best Storage Practices', body: 'Write seed phrase on paper in a fireproof safe. Never type it into a computer. Never photograph it. Steel backup plates exist for fire/water resistance. Never store in cloud notes or email.' },
    ],
    keyFacts: [
      'Your private key and seed phrase are equivalent — one can derive the other.',
      'A seed phrase restores your wallet on any compatible app worldwide.',
      'Hardware wallets (Ledger/Trezor) never expose your private key to the internet.',
      '~20% of all Bitcoin is estimated permanently lost due to lost private keys.',
    ],
    didYouKnow: 'The total possible private keys is 2²⁵⁶ — more than the number of atoms in the observable universe. Guessing one is effectively impossible.',
    questions: [
      {
        question: 'Should you ever share your seed phrase?',
        options: ['Yes, with support', 'Only with family', 'Never, with anyone', 'Only if the website looks safe'],
        correctIndex: 2,
        explanation: 'Sharing your seed phrase gives full control of your assets to someone else.'
      },
      {
        question: 'What is a mnemonic phrase?',
        options: ['A password you choose', 'A set of words to recover keys', 'A secret file', 'A QR code'],
        correctIndex: 1,
        explanation: 'A mnemonic phrase is a set of words used to recover your wallet.'
      },
      {
        question: 'Why are seed phrases important?',
        options: ['They are mandatory for login', 'They secure your wallet locally', 'They allow wallet recovery on any device', 'They make login faster'],
        correctIndex: 2,
        explanation: 'Seed phrases are the master key to recover your wallet anywhere.'
      },
      {
        question: 'What is a hardware wallet?',
        options: ['A physical device for key storage', 'A heavy software program', 'A cloud storage solution', 'A specialized crypto bank'],
        correctIndex: 0,
        explanation: 'Hardware wallets store keys on an offline physical device.'
      },
      {
        question: 'Which of these is a safe way to store keys?',
        options: ['In a password manager', 'In a notes app', 'On a physical piece of paper in a secure place', 'In an email'],
        correctIndex: 2,
        explanation: 'Offline physical storage is the most secure method for seed phrases.'
      }
    ],
    web3Task: {
      type: 'wallet-address',
      title: 'Validate Wallet Address',
      description: 'Ensure your wallet address is formatted correctly.',
      steps: ['Input address', 'Click "Verify"', 'Check status']
    }
  },
  {
    id: 'blockchain-networks',
    title: 'Blockchain Networks',
    description: 'Ethereum, Polygon, and beyond.',
    content: 'Different blockchains exist, each with its own focus (security, speed, cost). Layer 2s solve scaling issues.',
    sections: [
      { icon: '⛓️', heading: 'What Makes a Blockchain?', body: 'A blockchain is a distributed ledger — blocks of records cryptographically linked and replicated across thousands of nodes. No central server controls it; consensus rules govern everything.' },
      { icon: '🏔️', heading: 'Layer 1 Blockchains', body: 'L1s are the base chains: Bitcoin (security), Ethereum (smart contracts), Solana (speed), Avalanche (subnets). Each makes tradeoffs between decentralization, security, and scalability.' },
      { icon: '🚀', heading: 'Layer 2 Scaling Solutions', body: 'L2s process transactions off-chain and batch them back to L1, dramatically reducing cost and increasing speed. Examples: Arbitrum, Optimism (rollups), Polygon, zkSync (zero-knowledge proofs).' },
      { icon: '🤝', heading: 'Consensus Mechanisms', body: 'Proof of Work uses computation to validate — energy intensive. Proof of Stake uses staked tokens — used by Ethereum post-Merge. Both ensure no single party can cheat the network.' },
    ],
    keyFacts: [
      'Ethereum processes ~15 TPS; Visa ~24,000 TPS — L2s bridge this scalability gap.',
      'The Ethereum Merge in Sept 2022 reduced its energy use by ~99.95%.',
      'Bitcoin has never been successfully hacked at the protocol level since 2009.',
      'Cross-chain bridges allow assets to move between different blockchain networks.',
    ],
    didYouKnow: 'Ethereum\'s "gas" concept was inspired by real fuel — just as a car needs gas to move, transactions need gas to execute computations on-chain.',
    questions: [
      {
        question: 'What is a Layer 2 network?',
        options: ['A separate internet', 'A scaling solution built on top of a Layer 1', 'A backup hard drive', 'A social media app'],
        correctIndex: 1,
        explanation: 'Layer 2s handle transactions off-chain to reduce cost and increase speed.'
      },
      {
        question: 'Which of the following is a Layer 1 network?',
        options: ['Ethereum', 'Optimism', 'Arbitrum', 'Polygon zkEVM'],
        correctIndex: 0,
        explanation: 'Ethereum is a foundational Layer 1 blockchain.'
      },
      {
        question: 'What is the main benefit of Layer 2s?',
        options: ['Increased decentralization', 'Lower transaction costs and higher throughput', 'Better NFTs', 'More storage'],
        correctIndex: 1,
        explanation: 'L2s improve scalability by processing transactions faster and cheaper.'
      },
      {
        question: 'Why do blockchains need consensus mechanisms?',
        options: ['To store images', 'To agree on the state of the ledger', 'To speed up the internet', 'To limit access'],
        correctIndex: 1,
        explanation: 'Consensus is required to keep all nodes updated with the correct state.'
      },
      {
        question: 'What characterizes a distributed ledger?',
        options: ['Stored by a single bank', 'Accessible only in one region', 'Updated across many nodes', 'Deleted automatically'],
        correctIndex: 2,
        explanation: 'Distributed ledgers are updated and stored across many participants.'
      }
    ],
    web3Task: {
      type: 'blockchain-integrity',
      title: 'Blockchain Integrity',
      description: 'See how cryptographic linking protects the blockchain.',
      steps: [
        'Observe the initial chain',
        'Modify a block\'s data',
        'Notice the chain breakage'
      ]
    }
  },
  {
    id: 'transactions-tx',
    title: 'Transactions & Gas Fees',
    description: 'Moving value on-chain.',
    content: 'Every transaction requires energy and space. Gas fees pay validators to process your transaction.',
    sections: [
      { icon: '📤', heading: 'What Is a Transaction?', body: 'A transaction is a signed instruction sent to the blockchain — like "send 1 ETH from address A to address B." Once mined into a block, it is permanent and irreversible.' },
      { icon: '⛽', heading: 'What Is Gas?', body: 'Gas measures the computational effort to execute an operation. Simple transfers use 21,000 gas units. Complex smart contracts can use millions. You pay gas in ETH (or the chain\'s native token).' },
      { icon: '💸', heading: 'Gas Price & Priority', body: 'You set a gas price (in Gwei, a tiny fraction of ETH). Higher price = faster processing, as validators pick the most profitable transactions first. During congestion, prices spike dramatically.' },
      { icon: '📦', heading: 'Transaction Lifecycle', body: 'You sign → broadcast to mempool → validator picks up → included in block → confirmed. After ~12 confirmations on Ethereum, a transaction is considered irreversible.' },
    ],
    keyFacts: [
      '1 Gwei = 0.000000001 ETH — gas prices are measured in Gwei.',
      'EIP-1559 introduced base fees that get "burned" (removed from supply) rather than paid to validators.',
      'A failed transaction still costs gas — the work was still done by the network.',
      'MEV (Maximal Extractable Value) is when validators reorder transactions to profit from your trades.',
    ],
    didYouKnow: 'During the 2021 NFT boom, Ethereum gas fees reached over $200 per transaction — making small transactions economically impossible!',
    questions: [
      {
        question: 'What is Gas?',
        options: ['Fuel for cars', 'The unit that measures computation effort', 'A type of crypto token', 'A social club'],
        correctIndex: 1,
        explanation: 'Gas refers to the fee required to execute transactions on the Ethereum network.'
      }
    ],
    web3Task: {
      type: 'transfer',
      title: 'Simulate a Transfer',
      description: 'Send test tokens to a virtual recipient.',
      steps: [
        'Enter recipient address',
        'Specify amount (0.1 Test ETH)',
        'Adjust Gas preference (Normal/Fast)',
        'Click "Send"'
      ]
    }
  },

  // DEFI PHASE
  {
    id: 'defi-overview',
    title: 'What is DeFi?',
    description: 'Decentralized Finance explained.',
    content: 'DeFi uses smart contracts to provide financial services like lending and borrowing without banks.',
    sections: [
      { icon: '🏦', heading: 'Traditional Finance vs DeFi', body: 'Banks require ID, credit checks, and business hours. DeFi is permissionless — anyone with a wallet can access lending, borrowing, and trading 24/7 with no intermediaries.' },
      { icon: '📜', heading: 'Smart Contracts Power DeFi', body: 'DeFi protocols are smart contracts — code that automatically executes rules. Aave handles lending, Uniswap handles swaps, Compound handles savings. No humans involved in execution.' },
      { icon: '🔍', heading: 'Transparency & Composability', body: 'All DeFi code is open source and auditable. Protocols can interact (DeFi Lego) — e.g., borrow from Aave, swap on Uniswap, deposit into Yearn, all in one transaction.' },
      { icon: '⚠️', heading: 'DeFi Risks', body: 'Smart contract bugs, liquidation risk, impermanent loss, and rug pulls are real dangers. Always research protocols, check audits, and never invest more than you can afford to lose.' },
    ],
    keyFacts: [
      'DeFi\'s Total Value Locked (TVL) peaked at over $180 billion in November 2021.',
      'The first DeFi protocol, MakerDAO, launched in 2017 — pioneering the DAI stablecoin.',
      'Flash loans let you borrow millions with zero collateral — if returned in the same transaction.',
      'DeFi is available to anyone globally, including the 1.7 billion unbanked people worldwide.',
    ],
    didYouKnow: 'In 2020, "DeFi Summer" saw protocols launch so fast that yields sometimes exceeded 1,000% APY — though most were unsustainable incentive programs.',
    questions: [
      {
        question: 'Which is a core feature of DeFi?',
        options: ['Requires an ID', 'No central authority', 'Closed on weekends', 'Paper-based forms'],
        correctIndex: 1,
        explanation: 'DeFi is permissionless and does not rely on central banks.'
      }
    ]
  },
  {
    id: 'tokens-and-swaps',
    title: 'Swapping Tokens',
    description: 'Trading without an exchange.',
    content: 'Decentralized Exchanges (DEXs) allow direct peer-to-peer token trading using Liquidity Pools.',
    sections: [
      { icon: '🪙', heading: 'Token Standards: ERC-20', body: 'ERC-20 is the standard for fungible tokens on Ethereum. All tokens following this standard (USDC, UNI, LINK) are interchangeable — 1 USDC always equals 1 USDC.' },
      { icon: '🔄', heading: 'How DEXs Work', body: 'Unlike centralized exchanges (Coinbase, Binance), DEXs use Automated Market Makers (AMMs). Prices are set by a mathematical formula based on the ratio of tokens in a liquidity pool.' },
      { icon: '📊', heading: 'Slippage & Price Impact', body: 'Slippage is the difference between expected and actual price. Large trades against small pools cause high price impact. Set a slippage tolerance (0.5%–1%) to protect yourself.' },
      { icon: '💱', heading: 'Popular DEXs', body: 'Uniswap (Ethereum), PancakeSwap (BNB Chain), and dYdX (derivatives) are leading DEXs. They collectively handle billions in daily volume with no sign-up required.' },
    ],
    keyFacts: [
      'Uniswap V3 introduced "concentrated liquidity" — LPs can set price ranges to earn more fees.',
      'The x*y=k formula is the foundation of most AMMs — constant product market maker.',
      'DEX aggregators (1inch, Paraswap) route your trade across multiple DEXs for the best price.',
      'ERC-20 tokens require an "approval" transaction before a DEX can spend them.',
    ],
    didYouKnow: 'Uniswap V1 was built in just 10 months by a single developer — Hayden Adams — who learned Solidity from scratch with encouragement from Vitalik Buterin!',
    questions: [
      {
        question: 'Which standard is used for fungible tokens on Ethereum?',
        options: ['ERC-721', 'ERC-20', 'HTTP', 'TCP/IP'],
        correctIndex: 1,
        explanation: 'ERC-20 is the standard for fungible tokens.'
      }
    ],
    web3Task: {
      type: 'swap',
      title: 'Perform a Swap',
      description: 'Exchange Token A for Token B on a DEX.',
      steps: [
        'Select "Swap" on the DEX interface',
        'Choose "ETH" as input and "USDC" as output',
        'Approve the DEX to spend your ETH',
        'Confirm the Swap transaction'
      ]
    }
  },
  {
    id: 'liquidity-pools',
    title: 'Liquidity Pools',
    description: 'The engine of DeFi.',
    content: 'Liquidity Providers (LPs) deposit tokens into smart contracts to enable trading for others.',
    sections: [
      { icon: '🏊', heading: 'What Is a Liquidity Pool?', body: 'A liquidity pool is a smart contract holding reserves of two or more tokens. Traders swap against this pool instead of a counterparty. Anyone can be a liquidity provider (LP) and earn fees.' },
      { icon: '📐', heading: 'The AMM Formula', body: 'Most pools use x*y=k (constant product formula). As you buy token X, its price rises because the pool maintains the product. This creates automatic price discovery without order books.' },
      { icon: '💰', heading: 'LP Rewards & Impermanent Loss', body: 'LPs earn a % of every swap fee (typically 0.3%). But "impermanent loss" occurs when the price ratio changes — you\'d have more value just holding the tokens than providing liquidity.' },
      { icon: '📈', heading: 'Concentrated Liquidity (V3)', body: 'Uniswap V3 lets LPs specify a price range for their liquidity. This earns more fees when trading happens in your range, but you earn nothing when prices go outside it.' },
    ],
    keyFacts: [
      'The total TVL in liquidity pools across all DeFi reached over $100 billion at peak.',
      'LPs receive LP tokens representing their share — these can be staked for additional rewards.',
      'Impermanent loss becomes "permanent" if you withdraw when prices have diverged significantly.',
      'Some protocols like Curve specialize in stablecoin pools with minimal impermanent loss.',
    ],
    didYouKnow: 'The term "impermanent loss" is a bit misleading — the loss only becomes real when you withdraw. Many LPs still profit from trading fees despite the IL.',
    questions: [
      {
        question: 'How do LPs earn money?',
        options: ['Trading fees paid by users', 'A salary from the bank', 'Selling NFTs', 'They don\'t'],
        correctIndex: 0,
        explanation: 'Liquidity providers earn a portion of the trading fees from the swap pool.'
      }
    ]
  },
  {
    id: 'staking-yield',
    title: 'Staking & Yield',
    description: 'Putting your tokens to work.',
    content: 'Staking involves locking tokens to secure a network or provide liquidity in exchange for rewards.',
    sections: [
      { icon: '🔒', heading: 'Network Staking (PoS)', body: 'On Proof of Stake blockchains, validators must lock (stake) tokens as collateral. This secures the network and validators earn block rewards. Ethereum requires 32 ETH to become a validator.' },
      { icon: '💧', heading: 'Liquid Staking', body: 'Protocols like Lido let you stake any amount of ETH and receive stETH — a liquid token representing your staked position. You earn staking rewards while still being able to use stETH in DeFi.' },
      { icon: '🌾', heading: 'Yield Farming', body: 'Yield farming means actively moving assets between protocols to maximize APY. Some farms offer token rewards on top of fees, creating very high yields — but often with higher risk.' },
      { icon: '⚡', heading: 'APY vs APR', body: 'APR (Annual Percentage Rate) doesn\'t include compounding. APY (Annual Percentage Yield) does. A 100% APR compounded daily becomes ~171% APY. Always check which metric protocols display.' },
    ],
    keyFacts: [
      'Ethereum staking yields approximately 3-5% APY depending on total ETH staked.',
      'Slashing is the penalty for validator misbehavior — a % of staked ETH is destroyed.',
      'Liquid staking tokens (stETH, rETH) can be used as collateral in DeFi protocols.',
      'Over 30 million ETH (~25% of supply) is currently staked securing Ethereum.',
    ],
    didYouKnow: 'Rocket Pool allows anyone to run a validator node with just 8 ETH (instead of 32) by matching with community-pooled ETH — democratizing Ethereum staking.',
    questions: [
      {
        question: 'What is Proof of Stake?',
        options: ['A consensus mechanism using staked assets', 'A type of physical stake', 'A proof of work game', 'A photo filter'],
        correctIndex: 0,
        explanation: 'PoS uses stake instead of mining power to secure the network.'
      }
    ],
    web3Task: {
      type: 'stake',
      title: 'Lock for Rewards',
      description: 'Stake tokens in a secure vault.',
      steps: [
        'Connect your dashboard',
        'Select the "Staking Pool"',
        'Enter amount to lock',
        'Sign the "Lock" transaction'
      ]
    }
  },
  {
    id: 'stablecoins',
    title: 'Stablecoins',
    description: 'Hedge against volatility.',
    content: 'Stablecoins are tokens pegged to an asset like the USD to keep a stable value.',
    sections: [
      { icon: '⚖️', heading: 'What Are Stablecoins?', body: 'Stablecoins maintain a stable value by pegging to an external asset — usually the US Dollar. They combine crypto\'s programmability with traditional currency\'s stability, enabling DeFi without volatility.' },
      { icon: '🏦', heading: 'Fiat-Backed Stablecoins', body: 'USDC (Circle) and USDT (Tether) are backed 1:1 by real USD held in bank accounts. They\'re centralized — a company can freeze your address. But they\'re the most widely accepted.' },
      { icon: '📜', heading: 'Crypto-Backed Stablecoins', body: 'DAI is backed by overcollateralized crypto assets. You lock $150 worth of ETH to borrow $100 DAI. This is decentralized but requires more collateral to absorb price volatility.' },
      { icon: '⚗️', heading: 'Algorithmic Stablecoins', body: 'These use algorithms to expand/contract supply to maintain the peg. UST (Terra) famously collapsed in 2022, wiping $40 billion in days. Algorithmic designs remain highly risky.' },
    ],
    keyFacts: [
      'USDT is the most traded cryptocurrency by volume — surpassing Bitcoin on most days.',
      'USDC is the most regulated stablecoin, with regular audits by major accounting firms.',
      'MakerDAO\'s DAI has maintained its $1 peg since 2017 through multiple market crashes.',
      'Stablecoins process over $5 trillion in transactions annually — more than Visa.',
    ],
    didYouKnow: 'The Terra/LUNA collapse in May 2022 erased ~$40 billion in value in 72 hours — the largest algorithmic stablecoin failure in crypto history.',
    questions: [
      {
        question: 'Which is a popular stablecoin?',
        options: ['Bitcoin', 'Ethereum', 'USDT', 'Doge'],
        correctIndex: 2,
        explanation: 'USDT is pegged to the US Dollar.'
      }
    ]
  },

  // NFT PHASE
  {
    id: 'nfts-and-ownership',
    title: 'NFTs & Digital Assets',
    description: 'Unique tokens on the chain.',
    content: 'Non-Fungible Tokens (NFTs) prove ownership of unique items like art or gaming skins.',
    sections: [
      { icon: '🖼️', heading: 'What Is an NFT?', body: 'A Non-Fungible Token is a unique digital asset on the blockchain. Unlike ETH (fungible — each unit is identical), each NFT has a unique ID. Two NFTs from the same collection are NOT equal.' },
      { icon: '📋', heading: 'ERC-721 Standard', body: 'ERC-721 is the Ethereum standard for NFTs. Each token has a unique tokenId. The smart contract maps tokenIds to owner addresses, and this ownership record is public and permanent.' },
      { icon: '🎨', heading: 'What Can Be an NFT?', body: 'Art, music, game items, event tickets, domain names, real estate deeds, and identity credentials can all be NFTs. The NFT itself is the proof of ownership — the actual file can live anywhere.' },
      { icon: '⛏️', heading: 'Minting an NFT', body: 'Minting creates a new token on the blockchain. You call a smart contract\'s mint() function, pay gas, and a new unique tokenId is assigned to your address. This is permanent and immutable.' },
    ],
    keyFacts: [
      'The most expensive NFT ever sold was Beeple\'s "Everydays" for $69 million in March 2021.',
      'NFT metadata (name, image URL) is often stored on IPFS — a decentralized file system.',
      'ERC-1155 is a multi-token standard supporting both fungible and non-fungible tokens.',
      'Soulbound tokens (SBTs) are non-transferable NFTs proposed for identity and credentials.',
    ],
    didYouKnow: 'The first NFT was created in 2014 by Kevin McCoy — "Quantum" — a pixel art piece that sold for $1.4 million in 2021, years after being forgotten!',
    questions: [
      {
        question: 'What makes an NFT different from an ERC-20?',
        options: ['Cheaper', 'Unique and non-interchangeable', 'Only for images', 'No difference'],
        correctIndex: 1,
        explanation: 'Each NFT is unique (ID-based).'
      }
    ],
    web3Task: {
      type: 'mint',
      title: 'Mint a Test Certificate',
      description: 'Create your first digital asset.',
      steps: [
        'Upload your asset data (metadata)',
        'Click "Mint" button',
        'Wait for block confirmation',
        'View your asset in "Inventory"'
      ]
    }
  },
  {
    id: 'nft-marketplaces',
    title: 'Marketplaces',
    description: 'Buying and selling NFTs.',
    content: 'Platforms like OpenSea or Magic Eden allow users to list and trade their unique assets.',
    sections: [
      { icon: '🏪', heading: 'How NFT Marketplaces Work', body: 'Marketplaces like OpenSea, Blur, and Magic Eden are smart contract platforms where NFT owners list their tokens for sale. Buyers pay with ETH (or SOL on Solana) and the contract transfers ownership.' },
      { icon: '💎', heading: 'Royalties & Creator Fees', body: 'Smart contracts can encode royalties — a % of every secondary sale paid automatically to the original creator. This transformed how artists monetize digital work long after the initial sale.' },
      { icon: '📊', heading: 'Floor Price & Rarity', body: 'Floor price = cheapest NFT in a collection available to buy. Rarity tools rank NFTs by trait scarcity — a 1-of-1 ultra-rare trait commands a premium. Check Rarity.tools or NFTGo.' },
      { icon: '🔄', heading: 'Aggregators & Sweeping', body: 'Blur and Gem aggregate listings across multiple marketplaces. "Sweeping the floor" means buying many cheap NFTs at once — large buyers use aggregators to do this efficiently.' },
    ],
    keyFacts: [
      'OpenSea processed over $14 billion in NFT volume in 2021 alone.',
      'Blur surpassed OpenSea in trading volume by incentivizing traders with BLUR token rewards.',
      'Royalties are increasingly optional — many marketplaces let buyers bypass them.',
      'Wash trading (buying/selling to yourself) artificially inflates NFT volumes — be skeptical of stats.',
    ],
    didYouKnow: 'CryptoPunks — 10,000 pixel characters from 2017 — were free to claim originally. Today individual Punks sell for millions, making early claimers multi-millionaires.',
    questions: [
      {
        question: 'What is "Royalties" in NFTs?',
        options: ['A fee for the king', 'A % of resale value paid to creators', 'A type of crown', 'A login password'],
        correctIndex: 1,
        explanation: 'Creators can earn royalties automatically on every secondary sale.'
      }
    ]
  },
  {
    id: 'smart-contracts-logic',
    title: 'Deeds & Smart Contracts',
    description: 'Programming ownership.',
    content: 'Smart contracts automate the transfer of ownership when conditions are met.',
    sections: [
      { icon: '📜', heading: 'What Is a Smart Contract?', body: 'A smart contract is self-executing code deployed on a blockchain. It runs exactly as programmed — no human intermediary needed. Think: "If X happens, automatically do Y" with no trust required.' },
      { icon: '🔨', heading: 'Building Blocks of Solidity', body: 'Most Ethereum smart contracts are written in Solidity. Key concepts: functions (actions), mappings (key-value storage), events (logs), modifiers (access control), and payable (accepts ETH).' },
      { icon: '🔍', heading: 'Immutability & Audits', body: 'Once deployed, a smart contract code cannot change (unless upgradeable patterns are used). Bugs are permanent. This is why security audits by firms like Trail of Bits and OpenZeppelin are critical.' },
      { icon: '🏗️', heading: 'Real-World Use Cases', body: 'Smart contracts power DEXs, lending protocols, DAOs, NFT minting, token launches, escrow services, and more. They replace lawyers, banks, and escrow agents with trustless code.' },
    ],
    keyFacts: [
      'The DAO hack of 2016 exploited a reentrancy bug and drained $60M — leading to Ethereum\'s hard fork.',
      'OpenZeppelin provides battle-tested, audited contract templates used by thousands of projects.',
      'Gas optimization is crucial — inefficient code costs users more and slows adoption.',
      'Proxy patterns allow upgradeable contracts — the logic can change while storage persists.',
    ],
    didYouKnow: 'Nick Szabo coined "smart contracts" in 1994 — 20 years before Ethereum made them practical. He compared them to vending machines: input payment, get output automatically.',
    questions: [
      {
        question: 'Who executes smart contracts?',
        options: ['Validators/Miners', 'A central server', 'A legal clerk', 'Manual entry'],
        correctIndex: 0,
        explanation: 'Decentralized participants execute and verify contract logic.'
      }
    ]
  },
  {
    id: 'governance-daos',
    title: 'DAOs & Governance',
    description: 'Community-led projects.',
    content: 'Decentralized Autonomous Organizations (DAOs) allow token holders to vote on project decisions.',
    sections: [
      { icon: '🏛️', heading: 'What Is a DAO?', body: 'A DAO is an organization governed by code and community vote, not a CEO. Token holders propose and vote on changes — from treasury spending to protocol upgrades. Rules are enforced by smart contracts.' },
      { icon: '🗳️', heading: 'How Voting Works', body: 'Governance token holders submit proposals. Other holders vote (token-weighted). If quorum is reached and the vote passes, a timelock contract waits 48-72 hours, then executes automatically.' },
      { icon: '💰', heading: 'DAO Treasuries', body: 'Large DAOs manage billions in on-chain treasuries. Uniswap DAO controls $3B+, Compound $400M+. Members vote on how to deploy this capital — grants, investments, protocol development.' },
      { icon: '⚖️', heading: 'Challenges of DAOs', body: 'Voter apathy (most holders don\'t vote), whale dominance (rich voters control outcomes), and governance attacks (buying votes to exploit treasuries) are real challenges for DAOs today.' },
    ],
    keyFacts: [
      'MakerDAO was one of the first functional DAOs, governing the DAI stablecoin since 2017.',
      'Conviction voting and quadratic voting are alternatives to simple token-weighted voting.',
      'Snapshot is the most popular off-chain voting tool — no gas required to vote.',
      'Wyoming became the first US state to legally recognize DAOs as LLCs in 2021.',
    ],
    didYouKnow: 'The ConstitutionDAO raised $47 million in a week to buy a copy of the US Constitution at auction — and lost by $3M. All contributors were refunded, minus gas fees.',
    questions: [
      {
        question: 'What is the utility of a Governance Token?',
        options: ['Buying coffee', 'Voting on proposals', 'Changing your profile pic', 'Nothing'],
        correctIndex: 1,
        explanation: 'Governance tokens represent voting power in a system.'
      }
    ]
  },
  {
    id: 'metaverse-identity',
    title: 'Digital Identity',
    description: 'ENS and Avatars.',
    content: 'On-chain identity uses protocols like ENS (.eth) to represent users with readable names.',
    sections: [
      { icon: '🪪', heading: 'The Problem with Addresses', body: 'Ethereum addresses like 0x71C7656EC... are impossible to remember or verify visually. ENS (Ethereum Name Service) maps these to human-readable names like "vitalik.eth" — like DNS for wallets.' },
      { icon: '🌐', heading: 'ENS — Ethereum Name Service', body: 'ENS names are NFTs. You register them for 1-5 years and pay gas. Your ENS name can point to your ETH address, IPFS website, Twitter, email, and more — a decentralized identity hub.' },
      { icon: '🧩', heading: 'Soulbound Tokens & Credentials', body: 'Soulbound tokens (SBTs) are non-transferable NFTs proposed by Vitalik. They represent achievements, credentials, and reputation on-chain — your university degree or work history as an NFT.' },
      { icon: '🔮', heading: 'The Future of On-Chain Identity', body: 'DID (Decentralized Identifiers) is a W3C standard for self-sovereign identity. Combined with zero-knowledge proofs, you could prove "I am over 18" without revealing your actual birthdate.' },
    ],
    keyFacts: [
      'Over 2.5 million ENS names have been registered as of 2024.',
      'ENS is built on Ethereum but supports multi-chain resolution — one name, many chains.',
      'Short ENS names (3-4 characters) are extremely valuable, selling for thousands of ETH.',
      'Lens Protocol and Farcaster are decentralized social graphs building Web3 social identity.',
    ],
    didYouKnow: 'Vitalik Buterin\'s ENS name "vitalik.eth" resolves to his public wallet. You can send ETH to "vitalik.eth" just like sending an email — and it works!',
    questions: [
      {
        question: 'What does ENS stand for?',
        options: ['Every Name System', 'Ethereum Name Service', 'Entry Node Secure', 'Easy Network Setup'],
        correctIndex: 1,
        explanation: 'ENS maps complex addresses to human-readable names.'
      }
    ]
  }
];
