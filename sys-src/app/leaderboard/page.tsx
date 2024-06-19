import React from 'react'
import LeaderboardTable from './LeaderBoard'
import PointsUpdater from "./PunkteSystem";
import { MatchDataProvider } from "../context/MatchDataContext";

const Leaderboard = () => {
  return (
      <MatchDataProvider>
          <h1>Leaderboard</h1>
          <LeaderboardTable/>
          <PointsUpdater /> {}
      </MatchDataProvider>
  )
}

export default Leaderboard
