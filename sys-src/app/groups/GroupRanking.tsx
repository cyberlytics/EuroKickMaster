import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
} from "@mui/material";

interface Team {
  name: string;
  points: number;
  goalDifference: number;
}

interface GroupProps {
  groupName: string;
  teams: Team[];
}

const Group = ({ groupName, teams }: GroupProps) => {
  return (
    <Box component={Paper} px={2} pt={2} sx={{ marginBottom: 2 }}>
      <Typography variant="h4" gutterBottom>
        {groupName}
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell className="font-semibold">Platzierung</TableCell>
              <TableCell className="font-semibold">Mannschaft</TableCell>
              <TableCell className="font-semibold" align="right">
                Punkte
              </TableCell>
              <TableCell className="font-semibold" align="right">
                Tordifferenz
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {teams
              .sort((a, b) => b.points - a.points || b.goalDifference - a.goalDifference)
              .map((team, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{team.name}</TableCell>
                  <TableCell align="right">{team.points}</TableCell>
                  <TableCell align="right">{team.goalDifference}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Group;
