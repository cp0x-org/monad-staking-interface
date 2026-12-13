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
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box
        sx={{
          p: 2,
          bgcolor: 'var(--surface3)',
          color: theme.palette.text.primary,
          borderRadius: 'var(--r-card)'
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, overflowWrap: 'anywhere' }}>
            <Typography variant="h3" color="text.main" fontWeight="bold">
              Claim or Compound
            </Typography>
            <Typography variant="h4" fontWeight="normal">
              Balance: {balance} MON
            </Typography>
          </Box>
          <Box sx={{ display: 'none' }}></Box>
        </Box>
        <Box sx={{ display: 'none' }}></Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Button
          title="Stake"
          variant="contained"
          color="primary"
          onClick={handleClaim}
          disabled={!hasRewards || isPending}
          sx={{ width: '100%', overflowWrap: 'anywhere' }}
        >
          {isPending ? 'Processing…' : 'Claim ' + balance + ' MON'}
        </Button>
        <Button
          title="Stake"
          variant="contained"
          color="primary"
          onClick={handleCompound}
          disabled={!hasRewards || isPending}
          sx={{ width: '100%', overflowWrap: 'anywhere' }}
        >
          {isPending ? 'Processing…' : 'Compound ' + balance + ' MON'}
        </Button>
      </Box>
    </Box>
  );
};

export default DelegateTab;
