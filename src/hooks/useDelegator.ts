import { useReadContract } from 'wagmi';
import { stakingConfig } from '@/appconfig/abi/staking';
import { useConfigChainId } from 'hooks/useConfigChainId';

export type DelegatorResponseTuple = [
  bigint, // stake
  bigint, // accRewardPerToken
  bigint, // unclaimedRewards
  bigint, // deltaStake
  bigint, // nextDeltaStake
  bigint, // deltaEpoch (uint64 -> bigint)
  bigint // nextDeltaEpoch (uint64 -> bigint)
];

export interface DelegatorData {
  stake: bigint;
  accRewardPerToken: bigint;
  unclaimedRewards: bigint;
  deltaStake: bigint;
  nextDeltaStake: bigint;
  deltaEpoch: bigint;
  nextDeltaEpoch: bigint;
}

export const useDelegator = (
  validatorId: bigint | number | undefined,
  delegator: `0x${string}` | string | undefined
): {
  delegatorData: DelegatorData | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<unknown>;
} => {
  const { config: chainConfig } = useConfigChainId();

  const enabled =
    validatorId !== undefined && !!delegator && (delegator as string).startsWith('0x');

  const { data, isLoading, error, refetch } = useReadContract({
    abi: stakingConfig.abi,
    address: chainConfig.contracts.StakingContract as `0x${string}`,
    functionName: 'getDelegator',
    args: enabled
      ? [BigInt(validatorId as number | bigint), delegator as `0x${string}`]
      : undefined,
    query: {
      enabled
    }
  });

  let delegatorData: DelegatorData | null = null;

  if (data) {
    const [
      stake,
      accRewardPerToken,
      unclaimedRewards,
      deltaStake,
      nextDeltaStake,
      deltaEpoch,
      nextDeltaEpoch
    ] = data as unknown as DelegatorResponseTuple;

    delegatorData = {
      stake,
      accRewardPerToken,
      unclaimedRewards,
      deltaStake,
      nextDeltaStake,
      deltaEpoch,
      nextDeltaEpoch
    };
  }

  return {
    delegatorData,
    isLoading,
    error: (error as Error) ?? null,
    refetch
  };
};
