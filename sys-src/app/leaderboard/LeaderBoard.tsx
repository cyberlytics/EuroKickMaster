import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { getAllPlayers } from '../server/db/schema';
import { Player } from '../server/db/Player';


function sortPlayers(players: Player[]): Player[] {
  if(!players){
    return [];
  }
  else {
    return players.sort((player1, player2) => player2.points - player1.points)
  }
}

const sortedRows = sortPlayers(await getAllPlayers())

export default function LeaderboardTable() {
  return (
    <TableContainer style={{maxWidth: "fit-content"}} component={Paper}>
      <Table sx={{ maxWidth: "fit-content"}} >
        <TableHead>
          <TableRow>
            <TableCell align='left'>Rang</TableCell>
            <TableCell align="left">Name</TableCell>
            <TableCell align="left">Punkte</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
        {sortedRows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3} align="center">No data available</TableCell>
            </TableRow>
          ) : (
            sortedRows.map((row, index) => (
              <TableRow
                key={row.userId}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {index+1+'.'}
                </TableCell>
                <TableCell align="left">{row.name}</TableCell>
                <TableCell align="left">{row.points}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}