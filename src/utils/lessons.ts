export interface LessonSection { heading: string; body: string; icon: string; }
export interface Lesson {
  id: string;
  track: 'blockchain' | 'smartcontracts' | 'defi-nft';
  title: string;
  description: string;
  content: string;
  sections: LessonSection[];
  keyFacts: string[];
  didYouKnow?: string;
  questions: { question: string; options: string[]; correctIndex: number; explanation: string; }[];
  web3Task?: { type: string; title: string; description: string; steps: string[]; };
}

export const lessons: Lesson[] = [
  {
    id: 'bc-basics', track: 'blockchain',
    title: 'Blockchain Basics',
    description: 'Understand how blockchain works at its core.',
    content: 'A blockchain is a shared digital ledger where data is stored in linked blocks, secured by cryptography and maintained across many computers.',
    sections: [
      { icon: '⛓️', heading: 'What is a Block?', body: 'A block stores a batch of transaction records along with a timestamp and a cryptographic hash of the previous block. Blocks are the building units of a blockchain.' },
      { icon: '🔗', heading: 'How Blocks Chain Together', body: 'Each block contains the hash of the block before it. If you change data in one block, its hash changes — breaking all blocks after it. This makes tampering obvious.' },
      { icon: '🌐', heading: 'Decentralization', body: 'Thousands of computers called nodes each hold an identical copy of the blockchain. No single authority controls it — all nodes must agree through consensus.' },
    ],
    keyFacts: [
      'Bitcoin was the first blockchain, launched in January 2009.',
      'Blockchain data is immutable — once confirmed it cannot be altered.',
      'Nodes are the computers that store and validate the blockchain.',
    ],
    didYouKnow: 'The Bitcoin Genesis Block contains a newspaper headline: "Chancellor on brink of second bailout for banks" — a nod to why decentralized money matters.',
    questions: [
      { question: 'What links blocks together in a blockchain?', options: ['Timestamps', 'Cryptographic hashes', 'IP addresses', 'Passwords'], correctIndex: 1, explanation: 'Each block stores the hash of the previous block, forming an unbreakable chain.' },
      { question: 'Who controls a public blockchain?', options: ['A bank', 'The government', 'No single entity', 'The founder'], correctIndex: 2, explanation: 'Public blockchains are decentralized — thousands of nodes maintain them with no central authority.' },
      { question: 'What happens if you try to change data in an old block?', options: ['Nothing changes', 'All following blocks break', 'Only that block changes', 'The network ignores it'], correctIndex: 1, explanation: 'Changing one block alters its hash, which invalidates every block that follows it.' },
    ],
  },
  {
    id: 'bc-wallets', track: 'blockchain',
    title: 'Wallets & Keys',
    description: 'Learn how crypto wallets and key pairs work.',
    content: 'A crypto wallet stores your private keys — the secret codes that prove you own your assets and let you authorize transactions on the blockchain.',
    sections: [
      { icon: '👛', heading: 'What is a Crypto Wallet?', body: 'A wallet does not store coins — it stores private keys. These keys prove ownership of assets on the blockchain and allow you to sign transactions.' },
      { icon: '🔑', heading: 'Public vs Private Keys', body: 'Your public key (wallet address) is like a bank account number — share it to receive funds. Your private key is like a PIN — never share it with anyone.' },
      { icon: '🧊', heading: 'Hot vs Cold Wallets', body: 'Hot wallets (like MetaMask) are internet-connected and convenient. Cold wallets (like Ledger) are offline hardware devices that are far more secure for large amounts.' },
    ],
    keyFacts: [
      'Losing your private key means permanent, unrecoverable loss of funds.',
      'MetaMask is the most popular browser-based wallet with 30M+ users.',
      'Ethereum wallet addresses start with 0x and are 42 characters long.',
    ],
    didYouKnow: 'You can create unlimited wallet addresses — many users keep separate wallets for different purposes to improve privacy.',
    questions: [
      { question: 'What does a crypto wallet actually store?', options: ['Coins and tokens directly', 'Private keys', 'Your bank password', 'NFT images'], correctIndex: 1, explanation: 'Wallets store private keys. The actual assets live on the blockchain.' },
      { question: 'What is your public key (wallet address) used for?', options: ['Signing transactions', 'Receiving funds', 'Recovering your wallet', 'Paying gas fees'], correctIndex: 1, explanation: 'Share your public address freely so others can send you funds.' },
      { question: 'Which type of wallet offers the most security?', options: ['Browser extension', 'Mobile wallet', 'Cold/hardware wallet', 'Exchange account'], correctIndex: 2, explanation: 'Cold wallets are offline and never expose private keys to the internet.' },
    ],
    web3Task: { type: 'wallet-create-connect', title: 'Connect Your Wallet', description: 'Connect your MetaMask wallet to the app.', steps: ['Click Connect Wallet', 'Approve in MetaMask', 'See your connected address'] },
  },
  {
    id: 'bc-transactions', track: 'blockchain',
    title: 'Transactions & Gas',
    description: 'Learn how blockchain transactions and gas fees work.',
    content: 'Every action on a blockchain is a transaction. Transactions cost gas — a fee paid to validators who process and confirm your transaction.',
    sections: [
      { icon: '📤', heading: 'What is a Transaction?', body: 'A transaction is a signed instruction sent to the blockchain — like "send 0.1 ETH from address A to address B." Once confirmed in a block, it is permanent and cannot be reversed.' },
      { icon: '⛽', heading: 'What is Gas?', body: 'Gas measures the computational work needed to process your transaction. Simple transfers use less gas; complex smart contract calls use more. You pay gas in ETH.' },
      { icon: '⚡', heading: 'Gas Price & Speed', body: 'You choose how much to pay per unit of gas (in Gwei). Higher gas price = validators prioritize your transaction = faster confirmation.' },
    ],
    keyFacts: [
      '1 Gwei = 0.000000001 ETH — gas prices are tiny fractions of ETH.',
      'Even failed transactions still cost gas — the computation still happened.',
      'Higher gas price gets your transaction confirmed faster.',
    ],
    didYouKnow: 'During the 2021 NFT boom, Ethereum gas fees sometimes exceeded $200 for a single simple transaction!',
    questions: [
      { question: 'What is gas used for?', options: ['Powering your computer', 'Paying validators to process transactions', 'Creating new tokens', 'Storing data offline'], correctIndex: 1, explanation: 'Gas fees compensate the validators who compute and confirm your transaction.' },
      { question: 'Can a confirmed blockchain transaction be reversed?', options: ['Yes, within 24 hours', 'Yes, by the sender', 'No, it is permanent', 'Only by validators'], correctIndex: 2, explanation: 'Confirmed transactions are immutable — they cannot be undone.' },
      { question: 'What happens if you pay a higher gas price?', options: ['Transaction fails', 'Transaction is faster', 'You get a refund', 'Nothing changes'], correctIndex: 1, explanation: 'Validators prioritize transactions with higher gas prices.' },
    ],
    web3Task: { type: 'send-to-self', title: 'Send to Yourself', description: 'Send a small test transaction to your own address.', steps: ['Enter your own address', 'Set a small amount', 'Confirm and send'] },
  },
  {
    id: 'bc-networks', track: 'blockchain',
    title: 'Blockchain Networks',
    description: 'Understand mainnets, testnets, and Layer 2s.',
    content: 'Blockchain networks come in different types. Mainnets use real money; testnets are for practice. Layer 2s are faster, cheaper networks built on top of Layer 1s.',
    sections: [
      { icon: '🌍', heading: 'Mainnet vs Testnet', body: 'Mainnet is the real, live blockchain where transactions have real value. Testnet is a practice network with fake tokens — perfect for learning without risking real money.' },
      { icon: '🚀', heading: 'Layer 1 & Layer 2', body: 'Layer 1 is the base blockchain (Ethereum, Bitcoin). Layer 2 networks (Arbitrum, Polygon, Optimism) process transactions faster and cheaper by batching them onto L1.' },
      { icon: '🔌', heading: 'Connecting to Networks', body: 'MetaMask can connect to any network by adding its Chain ID and RPC URL. You switch networks to use different dApps or to save on gas fees.' },
    ],
    keyFacts: [
      'Testnets use faucets to distribute free test tokens for practice.',
      'Ethereum mainnet has Chain ID 1 — each network has a unique ID.',
      'Layer 2s inherit the security of their underlying Layer 1.',
    ],
    didYouKnow: 'There are over 100 active public blockchain networks today. Most dApps support multiple networks to let users choose the cheapest option.',
    questions: [
      { question: 'What is a testnet used for?', options: ['Real financial transactions', 'Mining new coins', 'Testing without risking real money', 'Storing NFTs'], correctIndex: 2, explanation: 'Testnets are practice networks with no real monetary value — safe for learning.' },
      { question: 'What is a Layer 2 network?', options: ['A second blockchain with no connection to L1', 'A scaling solution built on top of a Layer 1', 'A type of wallet', 'A testnet'], correctIndex: 1, explanation: 'L2s process transactions off-chain and batch them to L1 for security.' },
      { question: 'Where do you get free tokens on a testnet?', options: ['Buy them on an exchange', 'From a faucet', 'From a bank', 'Mine them yourself'], correctIndex: 1, explanation: 'Faucets are services that give free test tokens for development and practice.' },
    ],
    web3Task: { type: 'check-hela-connection', title: 'Connect to a Network', description: 'Connect your wallet to the HeLa testnet.', steps: ['Open MetaMask', 'Add HeLa network', 'Verify connection'] },
  },
  {
    id: 'bc-explorer', track: 'blockchain',
    title: 'Block Explorer Usage',
    description: 'Learn to read and use blockchain explorers.',
    content: 'A block explorer is a public website that lets anyone search and view blockchain data — transactions, wallet balances, and block details — in real time.',
    sections: [
      { icon: '🔍', heading: 'What is a Block Explorer?', body: 'Block explorers like Etherscan are search engines for the blockchain. You can look up any transaction, address, or block and see its full details publicly.' },
      { icon: '📋', heading: 'Reading a Transaction', body: 'A transaction shows: sender address, receiver address, amount sent, gas used, gas price, block number, and confirmation status. All fully public.' },
      { icon: '📊', heading: 'Checking an Address', body: 'Paste any wallet address to see its full transaction history, current token balances, and any NFTs it holds. Blockchain is fully transparent.' },
    ],
    keyFacts: [
      'Etherscan is the most popular Ethereum block explorer.',
      'Every transaction has a unique Transaction Hash (TxHash).',
      'Block explorers are free to use and require no account.',
    ],
    didYouKnow: 'You can track any wallet address on Etherscan — even celebrities and well-known crypto funds are watched by the community!',
    questions: [
      { question: 'What can you do on a block explorer?', options: ['Buy tokens', 'View transactions and balances', 'Mine new blocks', 'Create wallets'], correctIndex: 1, explanation: 'Block explorers let you search and view all public blockchain data.' },
      { question: 'What uniquely identifies a transaction?', options: ['Your name', 'The block number', 'The transaction hash (TxHash)', 'Gas price'], correctIndex: 2, explanation: 'Every transaction has a unique TxHash you can use to look it up.' },
      { question: 'Is blockchain data viewable by the public?', options: ['No, it is private', 'Only by the sender', 'Yes, anyone can view it', 'Only with special access'], correctIndex: 2, explanation: 'Public blockchains are transparent — all data is viewable by anyone.' },
    ],
    web3Task: { type: 'check-balance', title: 'Check Your Balance', description: 'Verify your wallet balance on a block explorer.', steps: ['Copy your wallet address', 'Open Etherscan', 'Paste address and check balance'] },
  },
  {
    id: 'bc-tokens', track: 'blockchain',
    title: 'Basic Tokens (ETH & ERC-20)',
    description: 'Understand ETH and the ERC-20 token standard.',
    content: 'ETH is the native currency of Ethereum used for gas fees. ERC-20 is the standard that allows anyone to create fungible tokens on Ethereum.',
    sections: [
      { icon: '💎', heading: 'What is ETH?', body: 'ETH is Ethereum\'s native cryptocurrency. It is used to pay gas fees for all transactions and smart contract interactions on the Ethereum network.' },
      { icon: '🪙', heading: 'ERC-20 Tokens', body: 'ERC-20 is the standard for creating fungible tokens on Ethereum. Tokens like USDC, LINK, and UNI all follow this standard — they are interchangeable with each other.' },
      { icon: '⚖️', heading: 'Fungible vs Non-Fungible', body: 'Fungible means each unit is identical and interchangeable — like dollar bills. Non-fungible means each item is unique — like an art piece. ERC-20 tokens are fungible.' },
    ],
    keyFacts: [
      'ETH is divisible up to 18 decimal places — the smallest unit is called Wei.',
      'ERC-20 tokens follow a standard interface, making them compatible with all wallets and dApps.',
      'Thousands of ERC-20 tokens exist — USDC, USDT, UNI, LINK, and more.',
    ],
    didYouKnow: '1 ETH = 1,000,000,000,000,000,000 Wei (10 to the power of 18). The smallest fraction of ETH is called a "Wei" after Wei Dai, a cryptography pioneer.',
    questions: [
      { question: 'What is ETH primarily used for on Ethereum?', options: ['Buying NFTs only', 'Paying gas fees', 'Creating wallets', 'Storing data'], correctIndex: 1, explanation: 'ETH is the native currency of Ethereum and is used to pay for all transaction fees.' },
      { question: 'What standard do fungible tokens use on Ethereum?', options: ['ERC-721', 'ERC-20', 'BEP-20', 'BTC'], correctIndex: 1, explanation: 'ERC-20 is the Ethereum standard for fungible (interchangeable) tokens.' },
      { question: 'Are two USDC tokens interchangeable with each other?', options: ['No, each is unique', 'Yes, they are identical', 'Only on testnets', 'Depends on the wallet'], correctIndex: 1, explanation: 'USDC follows ERC-20 — all units are identical and interchangeable, just like cash.' },
    ],
    web3Task: { type: 'wallet-address', title: 'Validate Your Address', description: 'Confirm your wallet address is correctly formatted.', steps: ['Copy your wallet address', 'Paste it in the validator', 'Confirm it is valid'] },
  },
  {
    id: 'sc-concept', track: 'smartcontracts',
    title: 'Smart Contract Concept',
    description: 'Understand what smart contracts are and why they matter.',
    content: 'A smart contract is self-executing code deployed on a blockchain. When conditions are met it runs automatically — no middleman, no trust required.',
    sections: [
      { icon: '📜', heading: 'What is a Smart Contract?', body: 'Smart contracts are programs stored on the blockchain that run automatically when triggered. Think: "If X happens, automatically do Y" — no human needed to enforce the rule.' },
      { icon: '🔨', heading: 'Why They Are Trustless', body: 'You do not need to trust the other party — you only need to trust the code. Once deployed, no one (not even the creator) can change how it works.' },
      { icon: '🏗️', heading: 'Real-World Use Cases', body: 'Smart contracts power DEXs (Uniswap), lending protocols (Aave), NFT minting, token launches, DAOs, and much more — replacing lawyers and banks with transparent code.' },
    ],
    keyFacts: [
      'Smart contracts cannot be changed after deployment unless an upgradeable pattern is used.',
      'Ethereum was the first platform to support smart contracts, launching in 2015.',
      'Nick Szabo coined the term "smart contract" in 1994 — 20 years before Ethereum.',
    ],
    didYouKnow: 'A vending machine is the best real-world analogy: insert coins (input), get a snack (output) — automatically, no cashier, no trust required.',
    questions: [
      { question: 'What is a smart contract?', options: ['A legal PDF document', 'Self-executing code on the blockchain', 'A crypto wallet', 'A type of NFT'], correctIndex: 1, explanation: 'Smart contracts are programs on the blockchain that run automatically when triggered.' },
      { question: 'Who runs a smart contract after deployment?', options: ['The developer', 'A bank', 'The blockchain network automatically', 'Government regulators'], correctIndex: 2, explanation: 'Smart contracts execute automatically on the blockchain — no human intervention needed.' },
      { question: 'Can a deployed smart contract normally be changed?', options: ['Yes, anytime by the creator', 'No, it is immutable unless upgradeable', 'Yes, by validators', 'Only on testnets'], correctIndex: 1, explanation: 'Once deployed, contract code is immutable — this is why testing carefully before deployment is critical.' },
    ],
  },
  {
    id: 'sc-solidity', track: 'smartcontracts',
    title: 'Solidity Basics',
    description: 'Introduction to the language used to write smart contracts.',
    content: 'Solidity is the most popular programming language for writing Ethereum smart contracts. It is statically-typed and compiled to bytecode that runs on the EVM.',
    sections: [
      { icon: '💻', heading: 'What is Solidity?', body: 'Solidity is a programming language designed for Ethereum smart contracts. It looks similar to JavaScript but runs on the Ethereum Virtual Machine (EVM), not a browser.' },
      { icon: '🧩', heading: 'Key Building Blocks', body: 'Functions define actions a contract can perform. Variables store data. Mappings store key-value pairs. Events log activity. Modifiers restrict who can call a function.' },
      { icon: '📦', heading: 'Compiling & Deploying', body: 'Solidity source code (.sol files) is compiled into bytecode by the Solidity compiler (solc). This bytecode is what actually gets deployed to the blockchain.' },
    ],
    keyFacts: [
      'Solidity files use the .sol extension.',
      'OpenZeppelin provides free, secure, audited Solidity templates used by thousands of projects.',
      'The Solidity compiler converts code to EVM bytecode the blockchain can execute.',
    ],
    didYouKnow: 'Solidity was created in 2014 by Gavin Wood and the Ethereum team. It is now the most-used smart contract language in the world.',
    questions: [
      { question: 'What language is used for Ethereum smart contracts?', options: ['Python', 'JavaScript', 'Solidity', 'Java'], correctIndex: 2, explanation: 'Solidity is the primary language for writing Ethereum smart contracts.' },
      { question: 'What does a mapping do in Solidity?', options: ['Loops through arrays', 'Stores key-value pairs like a dictionary', 'Sends ETH automatically', 'Creates NFTs'], correctIndex: 1, explanation: 'Mappings store key-value data, e.g. address => balance.' },
      { question: 'What is the purpose of a modifier in Solidity?', options: ['Speeds up the contract', 'Restricts who can call certain functions', 'Increases gas limit', 'Deletes old data'], correctIndex: 1, explanation: 'Modifiers add access control — for example, only the owner can call certain functions.' },
    ],
  },
  {
    id: 'sc-deploy', track: 'smartcontracts',
    title: 'Contract Deployment',
    description: 'Learn how smart contracts are deployed to the blockchain.',
    content: 'Deploying a smart contract sends its compiled bytecode to the blockchain, giving it a permanent address from which it can be interacted with forever.',
    sections: [
      { icon: '🚀', heading: 'What is Deployment?', body: 'Deploying sends your compiled contract code to the blockchain. It gets a unique, permanent address. From that moment, anyone can interact with it.' },
      { icon: '💸', heading: 'Cost of Deployment', body: 'Deploying costs gas because the network must store and execute the contract. Complex contracts with more code cost more gas to deploy.' },
      { icon: '🛠️', heading: 'Deployment Tools', body: 'Remix IDE (browser-based, beginner-friendly), Hardhat, and Foundry are the most common tools. Most developers test on testnets before deploying to mainnet.' },
    ],
    keyFacts: [
      'A deployed contract gets its own unique address — like a wallet address.',
      'Always deploy to a testnet first to catch bugs before using real money.',
      'Remix IDE lets you write, compile, and deploy Solidity in your browser for free.',
    ],
    didYouKnow: 'Once deployed, a contract\'s code cannot be altered. This is why smart contract audits are a multi-million dollar industry — bugs can be catastrophic.',
    questions: [
      { question: 'What happens when you deploy a smart contract?', options: ['It is stored on your computer', 'It is sent to the blockchain permanently', 'It runs locally in your browser', 'Nothing until you pay fees'], correctIndex: 1, explanation: 'Deployment sends your contract to the blockchain where it gets a permanent address.' },
      { question: 'Does deploying a contract cost gas?', options: ['No, it is free', 'Yes, always', 'Only on mainnet', 'Only for complex contracts'], correctIndex: 1, explanation: 'Every write operation on the blockchain costs gas, including contract deployment.' },
      { question: 'Which tool is best for beginners to deploy contracts?', options: ['Hardhat', 'Foundry', 'Remix IDE', 'Truffle CLI'], correctIndex: 2, explanation: 'Remix IDE runs in the browser with no setup — perfect for beginners.' },
    ],
  },
  {
    id: 'sc-interact', track: 'smartcontracts',
    title: 'Contract Interaction',
    description: 'Learn how to interact with deployed smart contracts.',
    content: 'After a contract is deployed, you interact by calling its functions. Read-only calls are free. Write calls cost gas and require a wallet signature.',
    sections: [
      { icon: '📞', heading: 'Calling Functions', body: 'View/pure functions only read data — free and instant. State-changing functions modify blockchain data — they cost gas and require your wallet signature.' },
      { icon: '📖', heading: 'ABI — The Contract Manual', body: 'The ABI (Application Binary Interface) describes a contract\'s functions and their parameters. You need the ABI plus the contract address to interact with any contract.' },
      { icon: '📡', heading: 'Events & Logs', body: 'Contracts emit events when important actions happen. Frontend apps listen to these events to update the UI in real time without constantly polling the blockchain.' },
    ],
    keyFacts: [
      'View and pure functions are free — no gas, no wallet needed.',
      'The ABI is like the contract\'s API documentation.',
      'ethers.js and wagmi are popular libraries for contract interaction in JavaScript.',
    ],
    didYouKnow: 'Every write interaction with a smart contract is recorded permanently on the blockchain — fully transparent and auditable by anyone, forever.',
    questions: [
      { question: 'What do you need to interact with a deployed contract?', options: ['Only the contract name', 'ABI and contract address', 'The creator\'s permission', 'A special license'], correctIndex: 1, explanation: 'The ABI defines the functions and the address tells you where the contract lives.' },
      { question: 'Do read-only (view) function calls cost gas?', options: ['Yes, always', 'No, they are free', 'Only on mainnet', 'Depends on the contract'], correctIndex: 1, explanation: 'View functions only read data and do not change the blockchain state — they are free.' },
      { question: 'What do contract events do?', options: ['Delete old data', 'Log activity on the blockchain', 'Transfer tokens automatically', 'Prevent hacks'], correctIndex: 1, explanation: 'Events log important actions so frontends and other apps can react to them.' },
    ],
  },
  {
    id: 'sc-wallet-connect', track: 'smartcontracts',
    title: 'Wallet Connection (Frontend)',
    description: 'Understand how dApps connect to user wallets.',
    content: 'dApps ask users to connect their wallet. This gives the dApp your address but never your private key — you remain fully in control of your funds.',
    sections: [
      { icon: '🔌', heading: 'Connecting a Wallet', body: 'When you click "Connect Wallet," the dApp asks MetaMask for your public address only. Your private key stays inside MetaMask — the dApp never sees it.' },
      { icon: '✍️', heading: 'Signing Transactions', body: 'For any write operation, your wallet pops up asking you to sign and approve the transaction. You always review and approve — the dApp cannot act without your signature.' },
      { icon: '📚', heading: 'Connection Libraries', body: 'Developers use libraries like ethers.js, wagmi, or web3.js to connect wallets in React or JavaScript frontends. These handle the technical details automatically.' },
    ],
    keyFacts: [
      'Connecting a wallet shares only your public address — never your private key.',
      'You must approve every transaction individually via your wallet.',
      'WalletConnect enables mobile wallets to connect to desktop dApps by scanning a QR code.',
    ],
    didYouKnow: '"Connect Wallet" is the Web3 equivalent of "Log In" — your wallet address is your identity. No username or password needed.',
    questions: [
      { question: 'What does connecting a wallet share with a dApp?', options: ['Your private key', 'Your seed phrase', 'Your public address only', 'Your full transaction history'], correctIndex: 2, explanation: 'Only your public address is shared. The private key stays safely inside your wallet.' },
      { question: 'Who signs and approves transactions in a dApp?', options: ['The dApp automatically', 'The developer', 'The user via their wallet', 'Validators'], correctIndex: 2, explanation: 'Every transaction requires explicit approval from the user through their wallet.' },
      { question: 'Does connecting your wallet give the dApp spending power?', options: ['Yes, full spending power', 'No, only read access to your address', 'Yes, but limited', 'Only for 24 hours'], correctIndex: 1, explanation: 'Connection only shares your address. Spending requires a separate signed approval per transaction.' },
    ],
    web3Task: { type: 'wallet-create-connect', title: 'Connect Your Wallet', description: 'Practice connecting your wallet to a dApp.', steps: ['Click Connect Wallet', 'Approve in MetaMask', 'Verify your address is shown'] },
  },
  {
    id: 'sc-dapp-flow', track: 'smartcontracts',
    title: 'Basic dApp Flow',
    description: 'Understand how decentralized applications work end to end.',
    content: 'A dApp has a normal web frontend but uses smart contracts as its backend instead of a central server. The full flow goes from wallet connection to on-chain confirmation.',
    sections: [
      { icon: '🖥️', heading: 'What is a dApp?', body: 'A dApp (decentralized application) has a regular web frontend (HTML, CSS, JavaScript/React) but its backend logic and data live in smart contracts on the blockchain.' },
      { icon: '🔄', heading: 'The Complete Flow', body: 'User visits dApp → connects wallet → reads data (free) → clicks an action → wallet prompts for signature → transaction sent → blockchain confirms → UI updates.' },
      { icon: '🔗', heading: 'Frontend Talks to Contracts', body: 'The frontend uses libraries like ethers.js to call contract functions through the user\'s wallet. Data from the contract is displayed in the UI in real time.' },
    ],
    keyFacts: [
      'dApp frontends are often hosted on IPFS — fully decentralized with no central server.',
      'Smart contract code is open source — anyone can verify what the dApp does.',
      'Most dApp frontends use React or Next.js just like regular web apps.',
    ],
    didYouKnow: 'Uniswap — the largest DEX — is a dApp. You can access it at uniswap.org or interact directly with the contract on Etherscan. The frontend is optional!',
    questions: [
      { question: 'What makes a dApp different from a regular app?', options: ['It uses a central server', 'It uses smart contracts instead of a central backend', 'It requires special hardware', 'It has no frontend'], correctIndex: 1, explanation: 'The key difference is the backend — dApps use smart contracts on the blockchain.' },
      { question: 'What does a user need to do a write transaction in a dApp?', options: ['Email confirmation', 'A wallet signature and gas fee', 'A username and password', 'Nothing extra'], correctIndex: 1, explanation: 'Write transactions require a signed approval from the user\'s wallet and gas to pay for computation.' },
      { question: 'Can anyone verify a dApp\'s smart contract code?', options: ['No, it is private', 'Yes, it is open source on the blockchain', 'Only the developer can', 'Only auditors can'], correctIndex: 1, explanation: 'Smart contract code is public and auditable by anyone on a block explorer.' },
    ],
  },

{
    id: 'defi-basics', track: 'defi-nft',
    title: 'DeFi Basics',
    description: 'Introduction to Decentralized Finance.',
    content: 'DeFi (Decentralized Finance) uses smart contracts to offer financial services — lending, borrowing, and trading — with no banks or intermediaries.',
    sections: [
      { icon: '🏦', heading: 'Traditional Finance vs DeFi', body: 'Banks require ID, credit checks, and only operate during business hours. DeFi is open 24/7 to anyone with a wallet — no ID, no approval, no waiting.' },
      { icon: '📜', heading: 'Smart Contracts Power DeFi', body: 'DeFi protocols are smart contracts. Aave handles lending, Uniswap handles swaps, and Curve handles stablecoin pools — all automatic, no humans needed.' },
      { icon: '⚠️', heading: 'DeFi Risks', body: 'Smart contract bugs, hacks, and market volatility are real risks in DeFi. Always research a protocol, check for audits, and never invest more than you can afford to lose.' },
    ],
    keyFacts: [
      'DeFi\'s Total Value Locked (TVL) peaked at over $180 billion in November 2021.',
      'No KYC or ID is required to use DeFi — just a wallet.',
      'MakerDAO was one of the first DeFi protocols, launching the DAI stablecoin in 2017.',
    ],
    didYouKnow: 'DeFi protocols are sometimes called "money legos" — they can be combined and stacked. You can borrow from Aave, swap on Uniswap, and deposit to Yearn all in one transaction.',
    questions: [
      { question: 'What replaces banks in DeFi?', options: ['Governments', 'Smart contracts', 'Credit agencies', 'Mining pools'], correctIndex: 1, explanation: 'DeFi uses smart contracts to automate financial services with no bank or intermediary.' },
      { question: 'Do you need an ID to use DeFi?', options: ['Yes, always', 'Yes, for borrowing only', 'No, just a wallet', 'Yes, a passport'], correctIndex: 2, explanation: 'DeFi is permissionless — anyone with a wallet can access it, no identity verification needed.' },
      { question: 'What is a major risk when using DeFi protocols?', options: ['Slow internet', 'Smart contract bugs', 'Wallet password', 'Too many tokens'], correctIndex: 1, explanation: 'Smart contract vulnerabilities can be exploited by hackers, so always research protocols carefully.' },
    ],
    web3Task: { type: 'check-hela-faucet', title: 'Get Test Tokens', description: 'Request test tokens from the HeLa faucet to practice DeFi.', steps: ['Go to the faucet', 'Enter your wallet address', 'Receive test tokens'] },
  },
  {
    id: 'defi-swaps', track: 'defi-nft',
    title: 'Token Swapping (DEX)',
    description: 'Learn how to swap tokens on a decentralized exchange.',
    content: 'A DEX (Decentralized Exchange) allows you to swap tokens directly from your wallet using smart contracts — no sign-up, no custodian, no waiting.',
    sections: [
      { icon: '🔄', heading: 'What is a DEX?', body: 'A Decentralized Exchange lets you swap tokens peer-to-peer through smart contracts. No account needed — just connect your wallet and trade any listed token pair.' },
      { icon: '📊', heading: 'Automated Market Makers (AMM)', body: 'Instead of order books, DEXs use AMMs. Prices are set by a mathematical formula based on the ratio of two tokens in a liquidity pool — no buyers/sellers to match.' },
      { icon: '📉', heading: 'Slippage Tolerance', body: 'Large trades can shift the pool ratio and change the price mid-swap. Slippage tolerance (e.g. 0.5%) protects you by canceling the swap if the price moves too far from expected.' },
    ],
    keyFacts: [
      'Uniswap is the largest DEX, regularly processing billions in daily volume.',
      'DEX trades settle on-chain — your tokens never leave your wallet until the swap executes.',
      'DEX aggregators like 1inch find the best swap route across multiple DEXs.',
    ],
    didYouKnow: 'Uniswap V1 was built by a single developer — Hayden Adams — in about 10 months after he learned Solidity from scratch. It launched with just $100k in liquidity.',
    questions: [
      { question: 'What is a DEX?', options: ['A centralized exchange like Coinbase', 'A decentralized exchange using smart contracts', 'A type of wallet', 'A block explorer'], correctIndex: 1, explanation: 'DEXs allow peer-to-peer token swaps through smart contracts with no central authority.' },
      { question: 'What determines token price on an AMM?', options: ['A company sets it', 'The ratio of tokens in the liquidity pool', 'Government regulation', 'Mining difficulty'], correctIndex: 1, explanation: 'AMMs use a mathematical formula (x*y=k) based on token ratios in the pool.' },
      { question: 'What is slippage in a DEX swap?', options: ['A network error', 'The difference between expected and actual swap price', 'A type of gas fee', 'When a transaction fails'], correctIndex: 1, explanation: 'Slippage occurs when large trades shift the pool price between when you submit and when it executes.' },
    ],
  },
  {
    id: 'defi-liquidity', track: 'defi-nft',
    title: 'Liquidity Pools',
    description: 'Understand how liquidity pools power DeFi trading.',
    content: 'Liquidity pools are smart contracts holding two tokens that traders swap against. Anyone can deposit tokens to become a Liquidity Provider and earn fees.',
    sections: [
      { icon: '🏊', heading: 'What is a Liquidity Pool?', body: 'A liquidity pool holds reserves of two tokens (e.g. ETH and USDC) in a smart contract. Traders swap against this pool instead of needing a counterparty.' },
      { icon: '💰', heading: 'How LPs Earn Fees', body: 'Liquidity Providers (LPs) deposit tokens into a pool and earn a share of every swap fee (typically 0.3%). The more trading activity, the more fees LPs earn.' },
      { icon: '📉', heading: 'Impermanent Loss', body: 'If the price ratio of your deposited tokens changes significantly, you may end up with less value than if you had simply held them. This is called impermanent loss.' },
    ],
    keyFacts: [
      'LP positions are represented by LP tokens — you get them when you deposit and burn them to withdraw.',
      'Impermanent loss only becomes real when you withdraw from the pool.',
      'Stablecoin-only pools (like on Curve) have near-zero impermanent loss.',
    ],
    didYouKnow: '"Impermanent loss" is a bit misleading — many LPs still profit because trading fees more than compensate for the price divergence in active pools.',
    questions: [
      { question: 'What is the role of a Liquidity Provider (LP)?', options: ['To validate transactions', 'To deposit tokens into a pool so others can trade', 'To create new tokens', 'To hack other pools'], correctIndex: 1, explanation: 'LPs supply the tokens that traders swap against, earning fees in return.' },
      { question: 'How do liquidity providers earn money?', options: ['By mining blocks', 'From a share of swap fees', 'From airdrops only', 'They do not earn anything'], correctIndex: 1, explanation: 'LPs receive a percentage of every swap fee generated by their pool.' },
      { question: 'What is impermanent loss?', options: ['A network outage', 'A permanent theft of funds', 'Value loss from token price ratio changes while providing liquidity', 'Too much gas cost'], correctIndex: 2, explanation: 'Impermanent loss occurs when the relative price of your deposited tokens changes while in the pool.' },
    ],
  },
  {
    id: 'defi-lending', track: 'defi-nft',
    title: 'Lending & Borrowing',
    description: 'Learn how DeFi lending protocols work.',
    content: 'DeFi lending protocols let you supply tokens to earn interest or borrow tokens by providing collateral — all automatically managed by smart contracts.',
    sections: [
      { icon: '💵', heading: 'Supplying & Earning Interest', body: 'Supply your tokens to a lending protocol (like Aave or Compound) and earn interest automatically. The interest rate adjusts based on supply and demand in real time.' },
      { icon: '🏦', heading: 'Borrowing with Collateral', body: 'To borrow, you must deposit collateral worth more than what you borrow (overcollateralization). This protects lenders — if you cannot repay, your collateral covers the debt.' },
      { icon: '⚡', heading: 'Liquidation', body: 'If your collateral value drops below the required threshold, your position is automatically liquidated. A liquidator repays your debt and takes your collateral (at a discount).' },
    ],
    keyFacts: [
      'Aave and Compound are the two largest DeFi lending protocols.',
      'Interest rates in DeFi adjust automatically based on utilization — no human sets them.',
      'Flash loans let you borrow any amount with zero collateral — as long as it is repaid in the same transaction.',
    ],
    didYouKnow: 'Flash loans are unique to DeFi. You can borrow millions of dollars with no collateral and no credit check — as long as the loan is repaid within the same block. Impossible in traditional finance!',
    questions: [
      { question: 'What is needed to borrow tokens in DeFi?', options: ['A credit score', 'Collateral worth more than the loan', 'A bank account', 'An ID card'], correctIndex: 1, explanation: 'DeFi uses overcollateralization — you lock up more value than you borrow to protect lenders.' },
      { question: 'What happens when your collateral value drops too low?', options: ['You get a warning email', 'Your position is liquidated automatically', 'Nothing happens', 'Your loan is extended'], correctIndex: 1, explanation: 'Liquidation is automatic in DeFi — smart contracts enforce the rules without any human intervention.' },
      { question: 'How are interest rates determined in DeFi lending?', options: ['Set by the government', 'Fixed forever at launch', 'Automatically by supply and demand', 'Voted on weekly by the team'], correctIndex: 2, explanation: 'DeFi interest rates adjust algorithmically based on how much of the pool is borrowed at any time.' },
    ],
  },
  {
    id: 'nft-basics', track: 'defi-nft',
    title: 'NFT Basics',
    description: 'Understand what NFTs are and how they work.',
    content: 'A Non-Fungible Token (NFT) is a unique digital asset on the blockchain. Unlike ETH (where each unit is identical), each NFT has a unique ID that cannot be replicated.',
    sections: [
      { icon: '🖼️', heading: 'What is an NFT?', body: 'NFT stands for Non-Fungible Token. Non-fungible means unique and not interchangeable. Each NFT has a unique tokenId on the blockchain — no two are the same.' },
      { icon: '📋', heading: 'ERC-721 Standard', body: 'ERC-721 is the Ethereum standard for NFTs. Each token has a unique tokenId mapped to an owner address in the smart contract. This ownership record is public and permanent.' },
      { icon: '🎨', heading: 'What Can Be an NFT?', body: 'Digital art, music, game items, event tickets, domain names, and credentials can all be NFTs. The NFT is proof of ownership — the actual file can be stored anywhere.' },
    ],
    keyFacts: [
      'The most expensive NFT ever sold was Beeple\'s "Everydays" for $69 million in 2021.',
      'NFT metadata (name, image URL) is typically stored on IPFS — a decentralized file system.',
      'ERC-1155 is a multi-token standard that supports both fungible and non-fungible tokens.',
    ],
    didYouKnow: 'The first NFT was created in 2014 by Kevin McCoy — "Quantum" — a pixelated artwork. It was forgotten for years and then sold for $1.4 million in 2021!',
    questions: [
      { question: 'What does "non-fungible" mean?', options: ['Very expensive', 'Unique and not interchangeable', 'Digital only', 'Created by an artist'], correctIndex: 1, explanation: 'Non-fungible means each token is unique — unlike ETH where every unit is identical.' },
      { question: 'What standard are NFTs built on for Ethereum?', options: ['ERC-20', 'BEP-20', 'ERC-721', 'ERC-1155 only'], correctIndex: 2, explanation: 'ERC-721 is the Ethereum standard for non-fungible tokens.' },
      { question: 'What does an NFT actually prove?', options: ['The file is stored on your computer', 'Ownership of a unique item on the blockchain', 'The art cannot be copied', 'The creator made money'], correctIndex: 1, explanation: 'An NFT is a proof-of-ownership record on the blockchain — not a copy protection mechanism.' },
    ],
  },
  {
    id: 'nft-minting', track: 'defi-nft',
    title: 'NFT Minting & Transfer',
    description: 'Learn how NFTs are created and transferred on-chain.',
    content: 'Minting creates a new NFT on the blockchain by calling a smart contract\'s mint function. Transferring moves ownership of an NFT from one address to another.',
    sections: [
      { icon: '⚒️', heading: 'What is Minting?', body: 'Minting calls the mint() function of an NFT contract. A new unique tokenId is created and assigned to your wallet address. This is permanently recorded on the blockchain.' },
      { icon: '🔁', heading: 'Transferring NFTs', body: 'Transferring calls transferFrom() on the contract. Ownership changes from one address to another. Every transfer is recorded on-chain — the full history is always visible.' },
      { icon: '⛽', heading: 'Gas & Network Choice', body: 'Minting on Ethereum mainnet can be expensive during high congestion. Many projects mint on Layer 2s like Polygon or Arbitrum to dramatically reduce gas costs for users.' },
    ],
    keyFacts: [
      'Once minted, an NFT\'s tokenId is permanent and can never be reused.',
      'You can view your NFTs on OpenSea or directly in MetaMask.',
      'Lazy minting defers the on-chain minting cost to the buyer, not the creator.',
    ],
    didYouKnow: 'During the Bored Ape Yacht Club mint in 2021, gas fees spiked so high that some users spent more on gas than on the actual NFT they were minting!',
    questions: [
      { question: 'What does minting an NFT do?', options: ['Copies an existing NFT', 'Creates a new unique token on the blockchain', 'Transfers tokens between wallets', 'Deletes old tokens'], correctIndex: 1, explanation: 'Minting creates a brand new NFT with a unique tokenId assigned to your address.' },
      { question: 'Where is NFT ownership recorded?', options: ['On the artist\'s computer', 'On IPFS only', 'On the blockchain', 'In a database'], correctIndex: 2, explanation: 'NFT ownership is tracked in the smart contract on the blockchain — permanent and transparent.' },
      { question: 'Why is minting on Layer 2 cheaper than Ethereum mainnet?', options: ['Layer 2 tokens are worth less', 'Layer 2 has lower gas fees', 'Layer 2 skips confirmation', 'Layer 2 is less secure'], correctIndex: 1, explanation: 'Layer 2 networks batch transactions, significantly reducing the gas cost per transaction.' },
    ],
    web3Task: { type: 'mint', title: 'Mint a Test NFT', description: 'Create your first digital asset on-chain.', steps: ['Click Mint', 'Approve the transaction in MetaMask', 'View your new NFT in your wallet'] },
  },
  {
    id: 'nft-utility', track: 'defi-nft',
    title: 'NFT Utility',
    description: 'Explore real-world uses for NFTs beyond digital art.',
    content: 'NFTs are far more than digital art. They serve as membership passes, game items, event tickets, loyalty rewards, and on-chain credentials — anything requiring proof of ownership.',
    sections: [
      { icon: '🎫', heading: 'Memberships & Access Passes', body: 'Many communities use NFTs as membership passes. Holding the NFT grants access to exclusive content, events, or Discord servers — ownership is verified on-chain automatically.' },
      { icon: '💰', heading: 'Creator Royalties', body: 'Smart contracts can encode royalties so creators earn a percentage of every secondary sale automatically. Artists can earn ongoing income every time their work resells.' },
      { icon: '🗳️', heading: 'Governance & Identity', body: 'NFTs can represent voting rights in a DAO — hold the NFT, vote on proposals. Soulbound tokens (non-transferable NFTs) are being explored for diplomas, credentials, and identity.' },
    ],
    keyFacts: [
      'Soulbound tokens (SBTs) are non-transferable NFTs proposed for diplomas and credentials.',
      'ENS names (.eth addresses) are NFTs — owning "yourname.eth" is verifiable on-chain.',
      'Several brands use NFTs as loyalty passes granting real-world perks and experiences.',
    ],
    didYouKnow: 'Starbucks launched an NFT loyalty program called "Starbucks Odyssey" where NFTs earned through coffee purchases unlock exclusive real-world experiences and rewards.',
    questions: [
      { question: 'Besides art, what else can NFTs be used for?', options: ['Only gaming items', 'Memberships, tickets, credentials, and loyalty passes', 'Mining cryptocurrency', 'Replacing passwords'], correctIndex: 1, explanation: 'NFTs can represent anything requiring verifiable proof of ownership — far beyond digital art.' },
      { question: 'How do royalties work for NFT creators?', options: ['They manually collect fees', 'Smart contracts automatically pay a % on every resale', 'Platforms pay a monthly fee', 'Buyers voluntarily tip creators'], correctIndex: 1, explanation: 'Royalties are encoded in the smart contract and paid automatically on every secondary sale.' },
      { question: 'What is a soulbound token?', options: ['An expensive rare NFT', 'A non-transferable NFT for identity and credentials', 'An NFT that burns after use', 'A DeFi governance token'], correctIndex: 1, explanation: 'Soulbound tokens are NFTs that cannot be transferred — designed to represent identity, diplomas, and achievements.' },
    ],
  },
];

