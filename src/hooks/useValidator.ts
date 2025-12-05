import { useReadContract } from 'wagmi';
import { stakingConfig } from '@/appconfig/abi/staking';
import { useConfigChainId } from 'hooks/useConfigChainId';

export type ValidatorData = {
  authAddress: string;
  flags: bigint;
  stake: bigint;
  accRewardPerToken: bigint;
  commission: bigint;
  unclaimedRewards: bigint;
  consensusStake: bigint;
  consensusCommission: bigint;
  snapshotStake: bigint;
  snapshotCommission: bigint;
  secpPubkey: string; // bytes as hex string
  blsPubkey: string; // bytes as hex string
};

export const useValidator = (
  validatorId: bigint | number | undefined
): {
  validator: ValidatorData | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<unknown>;
} => {
  const { config: chainConfig } = useConfigChainId();

  const { data, isLoading, error, refetch } = useReadContract({
    abi: stakingConfig.abi,
    address: chainConfig.contracts.StakingContract as `0x${string}`,
    functionName: 'getValidator',
    // ensure bigint arg; wagmi/viem expects bigint for uint64
    args: validatorId !== undefined ? [BigInt(validatorId)] : undefined,
    query: {
      enabled: validatorId !== undefined
    }
  });

  let validator: ValidatorData | null = null;
  if (data) {
    const [
      authAddress,
      flags,
      stake,
      accRewardPerToken,
      commission,
      unclaimedRewards,
      consensusStake,
      consensusCommission,
      snapshotStake,
      snapshotCommission,
      secpPubkey,
      blsPubkey
    ] = data as unknown as [
      string,
      bigint,
      bigint,
      bigint,
      bigint,
      bigint,
      bigint,
      bigint,
      bigint,
      bigint,
      string,
      string
    ];

    validator = {
      authAddress,
      flags,
      stake,
      accRewardPerToken,
      commission,
      unclaimedRewards,
      consensusStake,
      consensusCommission,
      snapshotStake,
      snapshotCommission,
      secpPubkey,
      blsPubkey
    };
  }

  return {
    validator,
    isLoading,
    error: (error as Error) ?? null,
    refetch
  };
};
