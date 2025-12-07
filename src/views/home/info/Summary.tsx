import Box from '@mui/material/Box';
import { Typography, Paper, Stack, useTheme, Card } from '@mui/material';
import Grid from '@mui/material/Grid';
import React from 'react';
import { ValidatorData } from 'hooks/useValidator';
import { DelegatorData } from 'hooks/useDelegator';
import { formatEther } from 'viem';
import { formatShortCurrency } from 'utils/formatters';
import { GetBalanceData } from '@wagmi/core/query';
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
                    {userBalance.formatted} (MON)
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
      </Grid>
    </Paper>
  );
}
