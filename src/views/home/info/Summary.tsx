import Box from '@mui/material/Box';
import { Typography, Paper, Stack, useTheme, Card } from '@mui/material';
import Grid from '@mui/material/Grid';
import React, { useState } from 'react';
import { formatEther } from 'viem';
import { BalancesData, useBalanceData } from 'hooks/useBalanceData';
import { useAccount, useReadContract } from 'wagmi';
import { enaConfig } from '@/appconfig/abi/Ena';
interface Props {
  balances: BalancesData;
}
export default function SummarySection(props: Props) {
  const theme = useTheme();
  const { address: userAddress } = useAccount();
  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };
  const balances = props.balances;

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
                USDe
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Typography variant="h3" sx={{ color: theme.palette.grey[500] }}>
                  {balances.usde ? parseFloat(formatEther(balances.usde)).toFixed(4) : '0'}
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
                sUSDe
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Typography variant="h3" sx={{ color: theme.palette.grey[500] }}>
                  {balances.susde ? parseFloat(formatEther(balances.susde)).toFixed(4) : '0'}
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
                ENA
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Typography variant="h3" sx={{ color: theme.palette.grey[500] }}>
                  {balances.ena ? parseFloat(formatEther(balances.ena)).toFixed(4) : '0'}
                </Typography>
                {/*{isChanged && futurePosition && (*/}
                {/*  <>*/}
                {/*    <ArrowRightAlt style={{ color: theme.palette.grey[500] }} />*/}
                {/*    <Typography variant="h3">*/}
                {/*      {futurePosition?.ltv*/}
                {/*        ? futurePosition?.ltv <= 0*/}
                {/*          ? '0'*/}
                {/*          : (parseFloat(formatUnits(futurePosition?.ltv, 18)) * 100).toFixed(2)*/}
                {/*        : '0'}*/}
                {/*    </Typography>*/}
                {/*  </>*/}
                {/*)}*/}
              </Box>
            </Stack>
          </Card>
        </Grid>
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
                sENA
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Typography variant="h3" sx={{ color: theme.palette.grey[500] }}>
                  {balances.sena ? parseFloat(formatEther(balances.sena)).toFixed(4) : '0'}
                  {/*{formatLLTV(marketData.lltv) ? formatLLTV(marketData.lltv)?.toFixed(2) + '%' : 'n/a'}*/}
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Paper>
  );
}
