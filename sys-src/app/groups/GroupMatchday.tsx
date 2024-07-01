import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import MatchClient from "./MatchClient";

export interface MatchProps {
  matchID: number;
  team1: string;
  team2: string;
  date: string;
  time: string;
  scoreTeam1?: number;
  scoreTeam2?: number;
}

interface MatchdayProps {
  matchday: number;
  matches: MatchProps[];
}

/**
 * GroupMatchday component to display matches for a specific matchday.
 * @param matchday - The number of the matchday 1, 2 or 3.
 * @param matches - The corresponding games for the matchday in the group.
 * @returns JSX for GroupMatchday.
 */
const Matchday = ({ matchday, matches }: MatchdayProps) => {
  return (
    <Card variant="outlined" sx={{ marginTop: 2 }}>
      <CardContent>
        <Typography variant="h5" component="div">
          {`Spieltag ${matchday}`}
        </Typography>
        <MatchClient matches={matches} />
      </CardContent>
    </Card>
  );
};

export default Matchday;
