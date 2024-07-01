"use client";
import React, { useEffect, useState } from 'react'
import LeaderboardTable from './LeaderBoard'
import PointsUpdater from "./PunkteSystem";
import { MatchDataProvider } from "../context/MatchDataContext";
import { Player } from '../server/db/interfaces';
import { getAllPlayers } from '../server/db/transactions';

const Leaderboard = () => {
  // sets the state up
  const [loading, setLoading] = useState(true); 
  const [players, setPlayers] = useState<Player[]>([]);

  // fetches the players
  useEffect(() => {
    const fetchAndSetPlayers = async () => {
      const playersData = await getAllPlayers();
      setPlayers(playersData);
      setLoading(false); 
    };

    fetchAndSetPlayers();
  }, []);


  return (
      <MatchDataProvider>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2.5em', marginBottom: '0.5em' }}>Leaderboard</h1>
      <LeaderboardTable players={players} loading={loading} />
      </div>
      <PointsUpdater /> {}
      </MatchDataProvider>
  )
}

export default Leaderboard
