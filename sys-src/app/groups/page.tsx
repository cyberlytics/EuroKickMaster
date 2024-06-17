import React from "react";
import { Typography } from "@mui/material";
import GroupData from "./GroupData";

const GroupStage = () => {
  return (
    <>
      <Typography variant="h4">Group Stage</Typography>
      <div className="flex flex-col items-center justify-center">
        <GroupData />
      </div>
    </>
  );
};

export default GroupStage;
