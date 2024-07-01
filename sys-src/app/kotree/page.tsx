"use client";
import React from 'react'
import TreeContainer from './TreeContainer'
import { TippDataProvider } from '../context/TippDataContext'
import { Typography } from '@mui/material';

const TournamentTree = () => {
  return (
    <div>
      <Typography variant="h4" align="center" sx={{ marginBottom: "30px" }}>KO Phase</Typography>
      <TippDataProvider>
          <TreeContainer />
      </TippDataProvider>
    </div>
  )
}

export default TournamentTree;
