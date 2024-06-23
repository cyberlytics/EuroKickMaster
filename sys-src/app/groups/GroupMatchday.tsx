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
