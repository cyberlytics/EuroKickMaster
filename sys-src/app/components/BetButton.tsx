import React, { useState } from 'react';
import { Button, CircularProgress } from '@mui/material';

const BetButton = ({ index, handleBetClick }: any) => {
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
