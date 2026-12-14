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
            <Typography variant="body2" color="text.main" fontWeight="bold">
              Delegate
            </Typography>
            <Typography variant="body2">Delegate Amount:</Typography>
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
            mb: 2
          }}
        >
          <Button
            variant="outlined"
            size="small"
            onClick={() => handlePercentClick(25)}
            // disabled={isInputDisabled}
            sx={{
              flex: 1,
              bgcolor: activePercentage === 25 ? theme.palette.secondary.main : 'transparent',
              color: activePercentage === 25 ? theme.palette.background.paper : 'inherit'
            }}
          >
            25%
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => handlePercentClick(50)}
            // disabled={isInputDisabled}
            sx={{
              flex: 1,
              bgcolor: activePercentage === 50 ? theme.palette.secondary.main : 'transparent',
              color: activePercentage === 50 ? theme.palette.background.paper : 'inherit'
            }}
          >
            50%
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => handlePercentClick(75)}
            // disabled={isInputDisabled}
            sx={{
              flex: 1,
              bgcolor: activePercentage === 75 ? theme.palette.secondary.main : 'transparent',
              color: activePercentage === 75 ? theme.palette.background.paper : 'inherit'
            }}
          >
            75%
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => handlePercentClick(100)}
            // disabled={isInputDisabled}
            sx={{
              flex: 1,
              bgcolor: activePercentage === 100 ? theme.palette.secondary.main : 'transparent',
              color: activePercentage === 100 ? theme.palette.background.paper : 'inherit'
            }}
          >
            Max
          </Button>
        </Box>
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
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            backgroundColor: theme.palette.background.paper,
            margin: '10px 0'
          }}
        >
          <Typography variant="h4" fontWeight="normal">
            Balance: {userBalance?.formatted} MON
          </Typography>
        </Box>
        <Button
          title="Delegate"
          variant="contained"
          color="primary"
          onClick={handleDelegate}
          disabled={!canSubmit || isPending}
          sx={{
            height: '58px',
            width: '100%',
            marginTop: '20px',
            fontFamily: 'Roboto, Arial, sans-serif',
            fontSize: '18px',
            fontWeight: 700
          }}
        >
          {isPending ? 'Delegating…' : 'Delegate'}
        </Button>
      </Box>
    </Box>
  );
};

export default DelegateTab;
