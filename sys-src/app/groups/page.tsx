import React from "react";
import { Typography } from "@mui/material";
import GroupData from "./GroupData";

const GroupStage = () => {
  return (
    <>
      <Typography variant="h4" align="center" mb={4}>
        Group Stage
      </Typography>
      <GroupData />
    </>
  );
};

export default GroupStage;
