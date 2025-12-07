import Box from '@mui/material/Box';
import { Typography, Paper, Stack, useTheme, Card } from '@mui/material';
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
export default function SummarySection(props: Props) {
  const theme = useTheme();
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
    <Paper>
      <Grid container spacing={2} sx={{ padding: '0px' }}>
        <Grid size={{ xs: 12, sm: 6 }} sx={{ padding: '0px' }}>
          <Card
            sx={{
              ...theme.applyStyles('dark', {
                bgcolor: 'background.default',
                border: 'none',
                borderRadius: '12px',
                padding: '20px'
              })
            }}
          >
            <Stack spacing={'30px'} sx={{ padding: '0px' }}>
              <Typography variant="h5" sx={{ fontWeight: 400, height: '24px', marginBottom: '8px' }}>
                Delegated
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Typography variant="h3" sx={{ color: theme.palette.grey[500] }}>
                  {formatShortCurrency(parseFloat(formatEther(validator?.snapshotStake || 0n)).toFixed(4))} (MON)
                </Typography>
                {/*{isChanged && futurePosition && (*/}
                {/*  <>*/}
                {/*    <ArrowRightAlt style={{ color: theme.palette.grey[500] }} />*/}
                {/*    <Typography variant="h3">*/}
                {/*      {futurePosition?.borrowAssets*/}
                {/*        ? futurePosition?.borrowAssets <= 0*/}
                {/*          ? '0'*/}
                {/*          : parseFloat(formatUnits(futurePosition?.borrowAssets, marketData.loanAsset?.decimals || 18)).toFixed(*/}
                {/*              4*/}
                {/*            )*/}
                {/*        : '0'}*/}
                {/*    </Typography>*/}
                {/*  </>*/}
                {/*)}*/}
              </Box>
            </Stack>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }} sx={{ padding: '0px' }}>
          <Card
            sx={{
              ...theme.applyStyles('dark', {
                bgcolor: 'background.default',
                border: 'none',
                borderRadius: '12px',
                padding: '20px'
              })
            }}
          >
            <Stack spacing={'30px'} sx={{ padding: '0px' }}>
              <Typography variant="h5" sx={{ fontWeight: 400, height: '24px', marginBottom: '8px' }}>
                Comission
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Typography variant="h3" sx={{ color: theme.palette.grey[500] }}>
                  {parseFloat(formatEther(validator?.commission || 0n)) * 100} %
                </Typography>
                {/*{isChanged && futurePosition && (*/}
                {/*  <>*/}
                {/*    <ArrowRightAlt style={{ color: theme.palette.grey[500] }} />*/}
                {/*    <Typography variant="h3">*/}
                {/*      {futurePosition?.collateral*/}
                {/*        ? futurePosition?.collateral <= 0*/}
                {/*          ? '0'*/}
                {/*          : parseFloat(*/}
                {/*              formatUnits(futurePosition?.collateral, marketData.collateralAsset?.decimals || 18)*/}
                {/*            ).toFixed(4)*/}
                {/*        : '0'}*/}
                {/*    </Typography>*/}
                {/*  </>*/}
                {/*)}*/}
              </Box>
            </Stack>
          </Card>
        </Grid>
        {userBalance && (
          <Grid size={{ xs: 12, sm: 6 }}>
            <Card
              sx={{
                ...theme.applyStyles('dark', {
                  bgcolor: 'background.default',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '20px'
                })
              }}
            >
              <Stack spacing={'30px'} sx={{ padding: '0px' }}>
                <Typography variant="h5" sx={{ fontWeight: 400, height: '24px', marginBottom: '8px' }}>
                  Your Balance
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <Typography variant="h3" sx={{ color: theme.palette.grey[500] }}>
                    {parseFloat(userBalance.formatted).toFixed(4)} (MON)
                  </Typography>
                </Box>
              </Stack>
            </Card>
          </Grid>
        )}

        {delegator && delegator?.stake && (
          <Grid size={{ xs: 12, sm: 6 }}>
            <Card
              sx={{
                ...theme.applyStyles('dark', {
                  bgcolor: 'background.default',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '20px'
                })
              }}
            >
              <Stack spacing={'30px'} sx={{ padding: '0px' }}>
                <Typography variant="h5" sx={{ fontWeight: 400, height: '24px', marginBottom: '8px' }}>
                  Your Staked Balance
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <Typography variant="h3" sx={{ color: theme.palette.grey[500] }}>
                    {formatShortCurrency(parseFloat(formatEther(delegator?.stake || 0n)).toFixed(4))} (MON)
                  </Typography>
                </Box>
              </Stack>
            </Card>
          </Grid>
        )}

        {/* Withdrawal Queue */}
        <Grid size={{ xs: 12 }}>
          <Card
            sx={{
              ...theme.applyStyles('dark', {
                bgcolor: 'background.default',
                border: 'none',
                borderRadius: '12px',
                padding: '20px'
              })
            }}
          >
            <Stack spacing={'20px'} sx={{ padding: 0 }}>
              <Typography variant="h5" sx={{ fontWeight: 400, height: '24px', marginBottom: '8px' }}>
                Withdrawal Queue
              </Typography>
              {isLoadingWithdrawals ? (
                <Typography variant="body1" sx={{ color: theme.palette.grey[500] }}>
                  Loading...
                </Typography>
              ) : withdrawals.length === 0 ? (
                <Typography variant="body1" sx={{ color: theme.palette.grey[500] }}>
                  Нет активных заявок на вывод
                </Typography>
              ) : (
                <Stack spacing={1}>
                  {withdrawals.map((w) => (
                    <Box key={w.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body1" sx={{ color: theme.palette.text.primary }}>
                        #{w.id}
                      </Typography>
                      <Typography variant="body1" sx={{ color: theme.palette.grey[500] }}>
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
    </Paper>
  );
}
