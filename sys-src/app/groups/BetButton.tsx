"use client";
import React from "react";
import { Button } from "@mui/material";
import { styled } from "@mui/system";

interface BetButtonProps {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const StyledButton = styled(Button)<{ selected: boolean }>(({ selected }) => ({
  backgroundColor: selected ? "green" : "black",
  color: "white",
  borderColor: selected ? "lightgreen" : "black",
  minWidth: "36px",
  minHeight: "36px",
  maxWidth: "36px",
  maxHeight: "36px",
  "&:hover": {
    backgroundColor: selected ? "green" : "black",
  },
}));

const BetButton: React.FC<BetButtonProps> = ({ selected, onClick, children }) => {
  return (
    <StyledButton variant="outlined" selected={selected} onClick={onClick}>
      {children}
    </StyledButton>
  );
};

export default BetButton;
