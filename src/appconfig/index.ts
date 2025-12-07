export const Mainnet = 1;
export const Arbitrum = 42161;
export const Base = 8453;
export const AnvilTest = 1222;
export const TenderlyTest = 1999999;
import { mainnet } from 'wagmi/chains';

export const appChainConfig = {
  [mainnet.id]: {
    contracts: {
      StakingContract: '0x0000000000000000000000000000000000001000'
    }
  }
} as const;

export const INPUT_DECIMALS = 18;
export const VALIDATOR_NUMBER = 68;
export const MONAD_CHAIN_ID = 143;
