"use client";
import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Player } from '../server/db/interfaces';
import { CircularProgress } from '@mui/material';

// Leaderboard data
interface LeaderboardTableProps {
  players: Player[];
  loading: boolean;
}

/**
 * Sorts the players by points.
 * @param players The list of players.
 * @returns The sorted list of players.
 */
const getSortedPlayers = (players: Player[]): Player[] => {
  if (!players) {
    return [];
  } else {
    return players.sort((player1, player2) => player2.points - player1.points);
  }
};

/**
 * Returns a LeaderboardTable with the Players
 * @param param The list of players and the loading state.
 * @returns A leaderboard component.
 */
const LeaderboardTable = ({ players, loading }: LeaderboardTableProps) => {
  const sortedRows = getSortedPlayers(players);

  return (
    <TableContainer style={{ maxWidth: '30%', margin: '0 auto' }} component={Paper}>
      <Table style={{ maxWidth: "100%", fontSize: '1.25rem' }}>
        <TableHead>
          <TableRow>
            <TableCell align="left" style={{ fontSize: '1.25rem', width:'10%' }}>Rang</TableCell>
            <TableCell align="left" style={{ fontSize: '1.25rem', width:'40%' }}>Name</TableCell>
            <TableCell align="left" style={{ fontSize: '1.25rem', width:'5%' }}>Punkte</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={3} align="center">
                <CircularProgress />
              </TableCell>
            </TableRow>
          ) : sortedRows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3} align="center">No data available</TableCell>
            </TableRow>
          ) : (
            sortedRows.map((row, index) => (
              <TableRow key={row.userId} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell component="th" scope="row" style={{ fontSize: '1.25rem' }}>
                  {index + 1 + '.'}
                </TableCell>
                <TableCell align="left" style={{ fontSize: '1.25rem' }}>{row.name}</TableCell>
                <TableCell align="left" style={{ fontSize: '1.25rem' }}>{row.points}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default LeaderboardTable;