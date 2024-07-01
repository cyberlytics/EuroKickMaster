import React from "react";
import { Typography } from "@mui/material";
import GroupData from "./GroupData";

/**
 * Component rendering the group stage header and the GroupData component.
 * @returns JSX for GroupStage
 */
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
