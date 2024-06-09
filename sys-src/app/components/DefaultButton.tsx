"use client";
import React from "react";
import Button from "@mui/material/Button";

/**
 * Default button for handling actions.
 * If possible, consider wrapping the button in a container to keep the use of client low.
 * @param text - The text to be displayed inside the button.
 * @param contained - If the button is contained or outlined.
 * @param onClick - The callback function invoked after clicking the button.
 * @returns 
 */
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
    <Button color="primary" variant={variant} onClick={onClick}>
      {text}
    </Button>
  );
};

export default DefaultButton;
