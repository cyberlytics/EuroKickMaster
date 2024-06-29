import React, { useState } from 'react';
import { Button, CircularProgress } from '@mui/material';

interface BetButtonProps {
  index?: number;
  handleBetClick: (index?: number) => void;
  isDisabled?: boolean;
}

const BetButton = ({ index, handleBetClick, isDisabled }: BetButtonProps) => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);

    if (index !== undefined) {
      handleBetClick(index);
    } else {
      handleBetClick();
    }

    setTimeout(() => {
      setLoading(false);
    }, 1000); 
  };

  return (
    <Button
      disabled={isDisabled ? isDisabled : false}
      variant="contained"
      color="primary"
      size="small"
      fullWidth
      onClick={handleClick}
      sx={{
        height: '32px',
        minWidth: 'unset',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '14px',
      }}
    >
      {loading ? <CircularProgress size={24} color="inherit" /> : 'Bet'}
    </Button>
  );
};

export default BetButton;
