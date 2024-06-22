"use client";
import React from 'react'
import TreeContainer from './TreeContainer'
import { TippDataProvider } from '../context/TippDataContext'
import { getUser } from '../server/checkUser';

const TournamentTree = () => {
  return (
    <div>
      <div>Tournament Tree</div>
      <TippDataProvider userId={getUser().userId}>
          <TreeContainer />
      </TippDataProvider>
    </div>
  )
}

export default TournamentTree
