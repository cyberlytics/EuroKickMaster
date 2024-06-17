import React from 'react'
import LeaderboardTable from './LeaderBoard'

const Leaderboard = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2.5em', marginBottom: '0.5em' }}>Leaderboard</h1>
      <LeaderboardTable />
    </div>
  )
}

export default Leaderboard
