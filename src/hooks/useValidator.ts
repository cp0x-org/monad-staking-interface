import { useReadContract } from 'wagmi';
import { stakingConfig } from '@/appconfig/abi/staking';
import { useConfigChainId } from 'hooks/useConfigChainId';

export type ValidatorResponseTuple = [
  string, // authAddress
  bigint, // flags
  bigint, // stake
  bigint, // accRewardPerToken
  bigint, // commission
  bigint, // unclaimedRewards
  bigint, // consensusStake
  bigint, // consensusCommission
  bigint, // snapshotStake
  bigint, // snapshotCommission
  string, // secpPubkey
  string // blsPubkey
];

export interface ValidatorData {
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
  secpPubkey: string;
  blsPubkey: string;
}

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
    ] = data as ValidatorResponseTuple;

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
