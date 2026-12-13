import Box from '@mui/material/Box';
import { CircularProgress, Paper, Stack, Tab, Tabs, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import React, { useState } from 'react';
import SummarySection from 'views/home/info/Summary';
import { useValidator } from 'hooks/useValidator';
import { MONAD_CHAIN_ID, VALIDATOR_NUMBER } from '@/appconfig';
import { useAccount, useBalance } from 'wagmi';
import { useDelegator } from 'hooks/useDelegator';
import TabPanel from 'views/home/components/TabPanel';
import { DelegateTab } from 'views/home/staketab/components';
import UndelegateTab from 'views/home/staketab/components/UndelegateTab';
import ClaimTab from 'views/home/staketab/components/ClaimTab';

export default function MainPage() {
  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };
  const { address: userAddress } = useAccount();
  const { validator, isLoading } = useValidator(VALIDATOR_NUMBER);

  const { delegatorData } = useDelegator(VALIDATOR_NUMBER, userAddress);
  const { data: userBalance } = useBalance({
    address: userAddress as `0x${string}`,
    chainId: MONAD_CHAIN_ID
  });

  console.log('delegatorData');
  console.log(delegatorData);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', padding: 4 }}>
        <CircularProgress />
      </Box>
    );
  }
  console.log('validator');
  console.log(validator);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h1" sx={{ fontSize: 'clamp(28px, 5vw, var(--t-hero-size))' }}>
          Monad Staking
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Stake your MON with cp0x (cp0x_by_STAKRspace)
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <SummarySection validator={validator} delegator={delegatorData} userBalance={userBalance} />
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Paper elevation={0} sx={{ p: { xs: 1.5, sm: 2 } }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="Staking actions"
              sx={{
                bgcolor: 'var(--surface2)',
                borderRadius: 'var(--r-control)',
                p: 0.5,
                mb: 2,
                '& .MuiTab-root': { flex: 1, minWidth: 0, minHeight: 44, px: 1, textTransform: 'none' }
              }}
            >
              <Tab label="Delegate" id="market-tab-0" aria-controls="market-tabpanel-0" />
              <Tab label="Undelegate" id="market-tab-1" aria-controls="market-tabpanel-1" />
              <Tab label="Claim" id="market-tab-2" aria-controls="market-tabpanel-2" />
            </Tabs>
            <TabPanel value={tabValue} index={0}>
              <DelegateTab userBalance={userBalance} />
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
              <UndelegateTab delegatorData={delegatorData} />
            </TabPanel>

            <TabPanel value={tabValue} index={2}>
              <ClaimTab delegatorData={delegatorData} />
            </TabPanel>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}
