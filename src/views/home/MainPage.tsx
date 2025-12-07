import Box from '@mui/material/Box';
import { CircularProgress, Paper, Tabs, Tab, useTheme } from '@mui/material';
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
  const theme = useTheme();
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
    <Box sx={{ padding: '16px 0px' }}>
      <h1>Monad Staking</h1>
      <h3>Stake your MON with cp0x (cp0x_by_STAKRspace)</h3>

      <Paper sx={{ padding: 0, marginBottom: 3 }}>
        <Grid container spacing={12.5}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Grid size={{ xs: 12 }}>
              <SummarySection validator={validator} delegator={delegatorData} userBalance={userBalance} />
            </Grid>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                aria-label="tabs"
                sx={{
                  height: '58px',
                  minHeight: '58px',
                  borderColor: 'black',
                  width: '100%',
                  '& .MuiTabs-flexContainer': {
                    border: 0,
                    height: '100%',
                    width: '100%'
                  }
                }}
              >
                <Tab label="Delegate" id="market-tab-0" aria-controls="market-tabpanel-0" sx={{ height: '100%', flex: 1 }} />
                <Tab label="Undelegate" id="market-tab-1" aria-controls="market-tabpanel-1" sx={{ height: '100%', flex: 1 }} />
                <Tab label="Claim" id="market-tab-3" aria-controls="market-tabpanel-3" sx={{ height: '100%', flex: 1 }} />
              </Tabs>
            </Box>
            <TabPanel value={tabValue} index={0} sx={{ bgcolor: theme.palette.background.paper }}>
              <DelegateTab userBalance={userBalance} />
            </TabPanel>

            <TabPanel value={tabValue} index={1} sx={{ bgcolor: theme.palette.background.paper }}>
              <UndelegateTab delegatorData={delegatorData} />
            </TabPanel>

            <TabPanel value={tabValue} index={2} sx={{ bgcolor: theme.palette.background.paper }}>
              <ClaimTab delegatorData={delegatorData} />
            </TabPanel>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
