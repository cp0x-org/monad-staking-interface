import Box from '@mui/material/Box';
import { Card, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import React, { useCallback, useEffect, useState } from 'react';
import { ValidatorData } from 'hooks/useValidator';
import { DelegatorData } from 'hooks/useDelegator';
import { formatEther } from 'viem';
import { formatShortCurrency } from 'utils/formatters';
import { GetBalanceData } from '@wagmi/core/query';
import { useAccount, usePublicClient } from 'wagmi';
import { stakingConfig } from '@/appconfig/abi/staking';
import { useConfigChainId } from 'hooks/useConfigChainId';
import { VALIDATOR_NUMBER } from '@/appconfig';
interface Props {
  validator?: ValidatorData | null;
  delegator?: DelegatorData | null;
  userBalance?: GetBalanceData;
}
const statCardSx = { height: '100%', p: 2 };

export default function SummarySection(props: Props) {
  const validator = props.validator;
  const delegator = props.delegator;
  const userBalance = props.userBalance;
  const { address } = useAccount();
  const publicClient = usePublicClient();
  const { config: chainConfig } = useConfigChainId();

  const [withdrawals, setWithdrawals] = useState<{ id: number; amount: bigint; epoch: bigint }[]>([]);
  const [isLoadingWithdrawals, setIsLoadingWithdrawals] = useState(false);

  const loadWithdrawals = useCallback(async () => {
    if (!publicClient || !address) {
      setWithdrawals([]);
      return;
    }
    setIsLoadingWithdrawals(true);
    try {
      const items: { id: number; amount: bigint; epoch: bigint }[] = [];
      let id = 0;
      while (id <= 255) {
        try {
          const res = (await publicClient.readContract({
            abi: stakingConfig.abi,
            address: chainConfig.contracts.StakingContract as `0x${string}`,
            functionName: 'getWithdrawalRequest',
            args: [BigInt(VALIDATOR_NUMBER), address as `0x${string}`, id]
          })) as readonly [bigint, bigint, bigint];
          const amount = res?.[0] ?? 0n;
          const epoch = res?.[2] ?? 0n;
          if (amount > 0n) {
            items.push({ id, amount, epoch });
          } else {
            break;
          }
        } catch (e) {
          // ignore read errors for specific ids
          console.warn('getWithdrawalRequest read failed for id', id, e);
        }
        id += 1;
      }
      setWithdrawals(items);
    } catch (e) {
      console.error('Failed to load withdrawals', e);
      setWithdrawals([]);
    } finally {
      setIsLoadingWithdrawals(false);
    }
  }, [publicClient, address, chainConfig.contracts.StakingContract]);

  useEffect(() => {
    void loadWithdrawals();
  }, [loadWithdrawals, delegator?.stake]);

  console.log('DELEGATOR');
  console.log(delegator);
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Card sx={statCardSx}>
          <Stack spacing={1}>
            <Typography variant="subtitle1">Delegated</Typography>
            <Typography variant="h3" component="p" color="text.secondary">
              {formatShortCurrency(parseFloat(formatEther(validator?.snapshotStake || 0n)).toFixed(4))} (MON)
            </Typography>
          </Stack>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <Card sx={statCardSx}>
          <Stack spacing={1}>
            <Typography variant="subtitle1">Commission</Typography>
            <Typography variant="h3" component="p" color="text.secondary">
              {parseFloat(formatEther(validator?.commission || 0n)) * 100} %
            </Typography>
          </Stack>
        </Card>
      </Grid>

      {userBalance && (
        <Grid size={{ xs: 12, sm: 6 }}>
          <Card sx={statCardSx}>
            <Stack spacing={1}>
              <Typography variant="subtitle1">Your Balance</Typography>
              <Typography variant="h3" component="p" color="text.secondary">
                {parseFloat(userBalance.formatted).toFixed(4)} (MON)
              </Typography>
            </Stack>
          </Card>
        </Grid>
      )}

      {delegator && delegator?.stake && (
        <Grid size={{ xs: 12, sm: 6 }}>
          <Card sx={statCardSx}>
            <Stack spacing={1}>
              <Typography variant="subtitle1">Your Staked Balance</Typography>
              <Typography variant="h3" component="p" color="text.secondary">
                {formatShortCurrency(parseFloat(formatEther(delegator?.stake || 0n)).toFixed(4))} (MON)
              </Typography>
            </Stack>
          </Card>
        </Grid>
      )}

      <Grid size={12}>
        <Card sx={{ p: 2 }}>
          <Stack spacing={2}>
            <Typography variant="h5" component="h2">
              Withdrawal Queue
            </Typography>
            {isLoadingWithdrawals ? (
              <Typography color="text.secondary">Loading...</Typography>
            ) : withdrawals.length === 0 ? (
              <Typography color="text.secondary">No pending withdrawals</Typography>
            ) : (
              <Stack spacing={1}>
                {withdrawals.map((w) => (
                  <Box key={w.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography>#{w.id}</Typography>
                    <Typography color="text.secondary">
                      {formatShortCurrency(parseFloat(formatEther(w.amount)).toFixed(4))} MON
                    </Typography>
                  </Box>
                ))}
              </Stack>
            )}
          </Stack>
        </Card>
      </Grid>
    </Grid>
  );
}
