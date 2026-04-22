import React from 'react';
import BlockChainBreak from './BlockChainBreak';
import CheckBalance from './CheckBalance';
import CheckHelaConnection from './CheckHelaConnection';
import CheckHelaFaucet from './CheckHelaFaucet';
import InstallMetaMask from './InstallMetaMask';
import SendToSelf from './SendToSelf';
import WalletAddress from './WalletAddress';
import WalletCreateAndConnect from './WalletCreateAndConnect';

export interface TaskComponentProps {
  onSuccess: () => void;
}

export const Web3TaskRegistry: Record<string, React.FC<TaskComponentProps>> = {
  'blockchain-integrity':   BlockChainBreak,
  'check-balance':          CheckBalance,
  'check-hela-connection':  CheckHelaConnection,
  'check-hela-faucet':      CheckHelaFaucet,
  'install-metamask':       InstallMetaMask,
  'send-to-self':           SendToSelf,
  'wallet-address':         WalletAddress,
  'wallet-create-connect':  WalletCreateAndConnect,
};
