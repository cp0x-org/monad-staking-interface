import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import Button from '@mui/material/Button';
import React, { useState, useCallback, useMemo } from 'react';
import { formatEther, parseEther } from 'viem';
import { useTheme } from '@mui/material/styles';
import { CustomInput } from 'components/CustomInput';
import { formatAssetOutput } from 'utils/formatters';
import { GetBalanceData } from '@wagmi/core/query';
import { useWriteContract } from 'wagmi';
import { stakingConfig } from '@/appconfig/abi/staking';
import { useConfigChainId } from 'hooks/useConfigChainId';
import { VALIDATOR_NUMBER } from '@/appconfig';

interface Props {
  userBalance?: GetBalanceData | null;
}

const DelegateTab = (props: Props) => {
  const theme = useTheme();
  const userBalance = props.userBalance;
  const { config: chainConfig } = useConfigChainId();
  const { writeContract, isPending } = useWriteContract();

  // const [addAmount, setAddAmount] = useState('');
  const [inputAmount, setInputAmount] = useState('');
  const [activePercentage, setActivePercentage] = useState<number | null>(null);

  const handlePercentClick = useCallback(
    (percent: number) => {
      if (!userBalance) return;

      const value = (parseFloat(formatEther(userBalance?.value || 0n)) * percent) / 100;
      // setAddAmount(value.toFixed(4));
      setInputAmount(value.toFixed(4));

      // Set active percentage
      setActivePercentage(percent);
    },
    [userBalance]
  );

  const canSubmit = useMemo(() => {
    try {
      if (!inputAmount || Number(inputAmount) <= 0) return false;
      if (!userBalance?.value) return false;
      const wei = parseEther(inputAmount as `${number}`);
      return wei > 0n && wei <= (userBalance?.value || 0n);
    } catch (err) {
      console.log(err);
      return false;
    }
  }, [inputAmount, userBalance]);

  const handleDelegate = useCallback(async () => {
    if (!canSubmit) return;
    try {
      const value = parseEther(inputAmount as `${number}`);
      writeContract({
        abi: stakingConfig.abi,
        address: chainConfig.contracts.StakingContract as `0x${string}`,
        functionName: 'delegate',
        args: [BigInt(VALIDATOR_NUMBER)],
        value
      });
    } catch (e) {
      console.error('Delegate tx failed', e);
    }
  }, [canSubmit, inputAmount, writeContract, chainConfig.contracts.StakingContract]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          p: 2,
          bgcolor: 'var(--surface3)',
          color: theme.palette.text.primary,
          borderRadius: 'var(--r-card)'
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="body2" color="text.main" fontWeight="bold">
              Delegate
            </Typography>
            <Typography variant="body2">Delegate Amount:</Typography>
          </Box>
          <Box sx={{ display: 'none' }}></Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <CustomInput
            autoFocus
            type="text"
            value={inputAmount}
            onChange={(e) => {
              let val = formatAssetOutput(e.target.value);
              // setAddAmount(val);
              setInputAmount(val);
              if (activePercentage !== null) setActivePercentage(null);
            }}
            placeholder="0"
            inputProps={{ inputMode: 'decimal', pattern: '[0-9]*\\.?[0-9]*' }}
            sx={{ flex: 1 }}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            gap: 1,
            '& .MuiButton-root': {
              flex: 1,
              minWidth: 0,
              minHeight: 32,
              px: 1,
              py: 0,
              borderRadius: 'var(--r-pill)',
              fontSize: 'var(--t-meta-size)'
            }
          }}
        >
          <Button
            variant="outlined"
            size="small"
            onClick={() => handlePercentClick(25)}
            // disabled={isInputDisabled}
            sx={
              activePercentage === 25
                ? { bgcolor: 'primary.light', color: 'primary.main', '&:hover': { bgcolor: 'primary.light' } }
                : undefined
            }
          >
            25%
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => handlePercentClick(50)}
            // disabled={isInputDisabled}
            sx={
              activePercentage === 50
                ? { bgcolor: 'primary.light', color: 'primary.main', '&:hover': { bgcolor: 'primary.light' } }
                : undefined
            }
          >
            50%
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => handlePercentClick(75)}
            // disabled={isInputDisabled}
            sx={
              activePercentage === 75
                ? { bgcolor: 'primary.light', color: 'primary.main', '&:hover': { bgcolor: 'primary.light' } }
                : undefined
            }
          >
            75%
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => handlePercentClick(100)}
            // disabled={isInputDisabled}
            sx={
              activePercentage === 100
                ? { bgcolor: 'primary.light', color: 'primary.main', '&:hover': { bgcolor: 'primary.light' } }
                : undefined
            }
          >
            Max
          </Button>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ px: 1, containerType: 'inline-size' }}>
          <Typography
            variant="h4"
            fontWeight="normal"
            sx={{
              fontSize: 'clamp(12px, 5cqi, 20px)',
              textWrap: 'balance',
              overflowWrap: 'anywhere',
              '@supports not (width: 1cqi)': { fontSize: '14px' }
            }}
          >
            Balance: {userBalance?.formatted} MON
          </Typography>
        </Box>
        <Button
          title="Delegate"
          variant="contained"
          color="primary"
          onClick={handleDelegate}
          disabled={!canSubmit || isPending}
          sx={{ width: '100%' }}
        >
          {isPending ? 'Delegating…' : 'Delegate'}
        </Button>
      </Box>
    </Box>
  );
};

export default DelegateTab;
