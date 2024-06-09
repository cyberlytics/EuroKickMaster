import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import MatchClient from "./MatchClient";

export interface MatchProps {
  team1: string;
  team2: string;
  date: string;
  time: string;
  score?: string; // Optionales Feld für das Ergebnis
}

interface MatchdayProps {
  matchday: number;
  group: string;
  matches: MatchProps[];
}

const Matchday = ({ matchday, group, matches }: MatchdayProps) => {
  return (
    <Card variant="outlined" sx={{ marginBottom: 2 }}>
      <CardContent>
        <Typography variant="h5" component="div">
          {`Spieltag ${matchday} - Gruppe ${group}`}
        </Typography>
        <MatchClient matches={matches} />
      </CardContent>
    </Card>
  );
};

export default Matchday;
