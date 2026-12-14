import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import Button from '@mui/material/Button';
import React, { useState, useCallback, useMemo } from 'react';
import { formatEther, parseEther } from 'viem';
import { useTheme } from '@mui/material/styles';
import { CustomInput } from 'components/CustomInput';
import { formatAssetOutput } from 'utils/formatters';
import { DelegatorData } from 'hooks/useDelegator';
import { useAccount, usePublicClient, useWriteContract } from 'wagmi';
import { stakingConfig } from '@/appconfig/abi/staking';
import { useConfigChainId } from 'hooks/useConfigChainId';
import { VALIDATOR_NUMBER } from '@/appconfig';
import { grey } from '@mui/material/colors';

interface Props {
  delegatorData?: DelegatorData | null;
}

const DelegateTab = (props: Props) => {
  const theme = useTheme();
  const delegatorData = props.delegatorData;
  const { address } = useAccount();
  const publicClient = usePublicClient();
  const { config: chainConfig } = useConfigChainId();
  const { writeContract, isPending } = useWriteContract();

  // const [addAmount, setAddAmount] = useState('');
  const [inputAmount, setInputAmount] = useState('');
  const [activePercentage, setActivePercentage] = useState<number | null>(null);

  const handlePercentClick = useCallback(
    (percent: number) => {
      if (!delegatorData) return;

      const value = (parseFloat(formatEther(delegatorData?.stake || 0n)) * percent) / 100;
      // setAddAmount(value.toFixed(4));
      setInputAmount(value.toFixed(4));

      // Set active percentage
      setActivePercentage(percent);
    },
    [delegatorData]
  );

  const canSubmit = useMemo(() => {
    try {
      if (!inputAmount || Number(inputAmount) <= 0) return false;
      const wei = parseEther(inputAmount as `${number}`);
      const max = delegatorData?.stake || 0n;
      return wei > 0n && wei <= max;
    } catch (err) {
      console.log(err);
      return false;
    }
  }, [inputAmount, delegatorData?.stake]);

  const findFreeWithdrawId = useCallback(async (): Promise<number> => {
    if (!publicClient || !address) throw new Error('No client or address');
    let id = 0;
    // uint8 range guard
    while (id <= 255) {
      try {
        const resWithAmount = (await publicClient.readContract({
          abi: stakingConfig.abi,
          address: chainConfig.contracts.StakingContract as `0x${string}`,
          functionName: 'getWithdrawalRequest',
          args: [BigInt(VALIDATOR_NUMBER), address as `0x${string}`, id]
        })) as readonly [bigint, bigint, bigint];

        const withdrawalAmount = resWithAmount?.[0] ?? 0n;
        if (withdrawalAmount === 0n) return id;
      } catch (e) {
        // If read reverts, skip to next id
        console.warn('getWithdrawalRequest read failed for id', id, e);
      }
      id += 1;
    }
    throw new Error('No free withdrawId found');
  }, [publicClient, address, chainConfig.contracts.StakingContract]);

  const handleUndelegate = useCallback(async () => {
    if (!canSubmit) return;
    try {
      const amount = parseEther(inputAmount as `${number}`);
      const withdrawId = await findFreeWithdrawId();
      writeContract({
        abi: stakingConfig.abi,
        address: chainConfig.contracts.StakingContract as `0x${string}`,
        functionName: 'undelegate',
        args: [BigInt(VALIDATOR_NUMBER), amount, withdrawId]
      });
    } catch (e) {
      console.error('Undelegate tx failed', e);
    }
  }, [canSubmit, inputAmount, findFreeWithdrawId, writeContract, chainConfig.contracts.StakingContract]);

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
              Undelegate
            </Typography>
            <Typography variant="body2">Undelegate Amount:</Typography>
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
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, px: 1, '& .MuiTypography-body2': { color: 'text.secondary' } }}>
          <Typography variant="h4" fontWeight="normal">
            Balance: {parseFloat(formatEther(delegatorData?.stake || 0n)).toFixed(4)} MON
          </Typography>

          {delegatorData?.deltaStake && (
            <>
              <Typography variant="h4" fontWeight="normal">
                Delta Stake: {parseFloat(formatEther(delegatorData?.deltaStake || 0n)).toFixed(4)} MON
              </Typography>
              <Typography variant="body2" fontWeight="normal" color={grey[500] as 'text.secondary'}>
                (will be available in next epoch)
              </Typography>
            </>
          )}
        </Box>
        <Button
          title="Undelegate"
          variant="contained"
          color="primary"
          onClick={handleUndelegate}
          disabled={!canSubmit || isPending}
          sx={{ width: '100%' }}
        >
          Undelegate
        </Button>
      </Box>
    </Box>
  );
};

export default DelegateTab;
