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

export const config = getDefaultConfig({
  appName: 'Monad Staking Interface',
  projectId: '3bd0ad741725d54fbc9a4c7b6545720e',
  chains: [monad],
  ssr: false
});
