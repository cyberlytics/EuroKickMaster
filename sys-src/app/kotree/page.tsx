"use client";
import React from 'react'
import TreeContainer from './TreeContainer'
import { TippDataProvider } from '../context/TippDataContext'

const TournamentTree = () => {
  return (
    <div>
      <div>Tournament Tree</div>
      <TippDataProvider>
          <TreeContainer />
      </TippDataProvider>
    </div>
  )
}

export default TournamentTree
