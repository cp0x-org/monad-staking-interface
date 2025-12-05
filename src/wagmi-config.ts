// import { http, createConfig } from 'wagmi'
// import { mainnet, sepolia, Chain } from 'wagmi/chains';
import { mainnet, base, polygon, unichain, Chain } from 'wagmi/chains';
// import { coinbaseWallet, injected, walletConnect } from 'wagmi/connectors'

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { createConfig, http } from '@wagmi/core';
import { mainnet as mainnetCore } from '@wagmi/core/chains';

// import { Chain } from 'wagmi'

const monad: Chain = {
  id: 143,
  name: 'Monad',
  nativeCurrency: {
    name: 'Monad',
    symbol: 'Mon',
    decimals: 18
  },
  rpcUrls: {
    default: {
      http: ['https://rpc1.monad.xyz']
    },
    public: {
      http: ['https://rpc1.monad.xyz']
    }
  },
  blockExplorers: {
    default: {
      name: 'Monad Explorer',
      url: 'https://monadvision.com/'
    }
  },
  testnet: false
};

const mainnetCustom = {
  ...mainnet
  // rpcUrls: {
  //   default: { http: ['https://mainnet.gateway.tenderly.co/pdi7AAywqnL5vR9UcNZag'] }
  //   // public: { http: ['https://mainnet.gateway.tenderly.co/pdi7AAywqnL5vR9UcNZag'] }
  // }
};

const baseCustom = {
  ...base,
  rpcUrls: {
    default: { http: ['https://base.gateway.tenderly.co/4ZBIIWD6nHhRpKjsjBbW76'] }
    // public: { http: ['https://base.gateway.tenderly.co/4ZBIIWD6nHhRpKjsjBbW76'] }
  }
};

const polygonCustom = {
  ...polygon,
  rpcUrls: {
    default: { http: ['https://polygon-mainnet.infura.io/v3/b685c66673a84c0dbd363bc4524c2e73'] }
    // public: { http: ['https://polygon-mainnet.infura.io/v3/b685c66673a84c0dbd363bc4524c2e73'] }
  }
};

export const config = getDefaultConfig({
  appName: 'Monad Staking Interface',
  projectId: '3bd0ad741725d54fbc9a4c7b6545720e',
  chains: [monad],
  ssr: false
});
