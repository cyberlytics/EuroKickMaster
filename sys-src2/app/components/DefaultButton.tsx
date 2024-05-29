"use client";
import React from "react";
import Button from "@mui/material/Button";
import { ThemeProvider } from "@mui/material";
import theme from "../styles/theme";

const DefaultButton = ({
  text,
  contained,
  onClick
}: {
  text: string;
  contained?: boolean;
  onClick?: () => void;
}) => {
  const variant = contained ? "contained" : "outlined";
  return (
    <ThemeProvider theme={theme}>
      <Button color="primary" variant={variant} onClick={onClick}>
        {text}
      </Button>
    </ThemeProvider>
  );
};

export default DefaultButton;
