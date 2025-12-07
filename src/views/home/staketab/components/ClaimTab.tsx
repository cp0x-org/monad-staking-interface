import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import Button from '@mui/material/Button';
import React from 'react';
import { useTheme } from '@mui/material/styles';
import { DelegatorData } from 'hooks/useDelegator';
import { formatEther } from 'viem';
import { useWriteContract } from 'wagmi';
import { stakingConfig } from '@/appconfig/abi/staking';
import { useConfigChainId } from 'hooks/useConfigChainId';
import { VALIDATOR_NUMBER } from '@/appconfig';

interface Props {
  delegatorData?: DelegatorData | null;
}

const DelegateTab = (props: Props) => {
  const theme = useTheme();
  const delegatorData = props.delegatorData;
  const { writeContract, isPending } = useWriteContract();
  const { config: chainConfig } = useConfigChainId();
  const balance = parseFloat(formatEther(delegatorData?.unclaimedRewards || 0n)).toFixed(4);
  const hasRewards = (delegatorData?.unclaimedRewards || 0n) > 0n;

  const handleClaim = () => {
    try {
      writeContract({
        abi: stakingConfig.abi,
        address: chainConfig.contracts.StakingContract as `0x${string}`,
        functionName: 'claimRewards',
        args: [BigInt(VALIDATOR_NUMBER)]
      });
    } catch (e) {
      console.error('Claim tx failed', e);
    }
  };

  const handleCompound = () => {
    try {
      writeContract({
        abi: stakingConfig.abi,
        address: chainConfig.contracts.StakingContract as `0x${string}`,
        functionName: 'compound',
        args: [BigInt(VALIDATOR_NUMBER)]
      });
    } catch (e) {
      console.error('Compound tx failed', e);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, padding: 0 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          padding: '20px',
          bgcolor: theme.palette.background.default,
          borderBottomLeftRadius: '12px',
          borderBottomRightRadius: '12px'
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            height: '80px',
            alignItems: 'center',
            marginBottom: '20px',
            marginTop: '15px'
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
              width: '100%'
            }}
          >
            <Typography variant="h3" color="text.main" fontWeight="bold">
              Claim or Compound
            </Typography>
            <Typography variant="h4" fontWeight="normal">
              Balance: {balance} MON
            </Typography>
          </Box>
          <Box
            sx={{
              paddingRight: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          ></Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}></Box>
      </Box>

      <Box
        sx={{
          width: '100%',
          padding: '25px 20px',
          border: '1px solid',
          borderTop: 'none',
          borderBottomLeftRadius: '12px',
          borderBottomRightRadius: '12px',
          borderColor: theme.palette.grey[800],
          mt: '-25px'
        }}
      >
        <Button
          title="Stake"
          variant="contained"
          color="primary"
          onClick={handleClaim}
          disabled={!hasRewards || isPending}
          sx={{
            height: '40px',
            width: '100%',
            marginTop: '20px',
            fontFamily: 'Roboto, Arial, sans-serif',
            fontSize: '18px',
            fontWeight: 700
          }}
        >
          {isPending ? 'Processing…' : 'Claim ' + balance + ' MON'}
        </Button>
        <Button
          title="Stake"
          variant="contained"
          color="primary"
          onClick={handleCompound}
          disabled={!hasRewards || isPending}
          sx={{
            height: '40px',
            width: '100%',
            marginTop: '20px',
            fontFamily: 'Roboto, Arial, sans-serif',
            fontSize: '18px',
            fontWeight: 700
          }}
        >
          {isPending ? 'Processing…' : 'Compound ' + balance + ' MON'}
        </Button>
      </Box>
    </Box>
  );
};

export default DelegateTab;
