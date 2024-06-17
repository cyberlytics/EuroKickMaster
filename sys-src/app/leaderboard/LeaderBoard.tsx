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
import { getAllPlayers } from '../server/db/transactions';
import { CircularProgress } from '@mui/material';

export default function LeaderboardTable() {

  const [loading, setLoading] = React.useState(true); 
  const [sortedRows, setSortedRows] = React.useState<Player[]>([]);

  React.useEffect(() => {
    const fetchAndSortPlayers = async () => {
      const players = await getAllPlayers();
      const sortedPlayers = getSortedPlayers(players);
      setSortedRows(sortedPlayers);
      setLoading(false); 
    };

    fetchAndSortPlayers();
  }, []);

  const getSortedPlayers = (players: Player[]): Player[] => {
    if (!players) {
      return [];
    } else {
      return players.sort((player1, player2) => player2.points - player1.points);
    }
  };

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