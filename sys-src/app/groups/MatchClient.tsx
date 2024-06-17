"use client";
import React, { useState } from "react";
import { Grid, Typography, Box } from "@mui/material";
import BetButton from "./BetButton";
import { MatchProps } from "./GroupMatchday";

interface Props {
  matches: MatchProps[];
}

const MatchClient = ({ matches }: Props) => {
  const [selectedBets, setSelectedBets] = useState<{ [key: number]: string }>({});

  const handleBet = (index: number, bet: string) => {
    setSelectedBets({ ...selectedBets, [index]: bet });
  };
  const result = (match: MatchProps) => {
    let score = "-";
    if (match.scoreTeam1 === undefined) score = "- : -";
    else {
      score = match.scoreTeam1 + " : " + match.scoreTeam2;
    }
    return score;
  };
  return (
    <>
      {matches.map((match, index) => (
        <Box
          key={index}
          sx={{ marginTop: 2, borderTop: index !== 0 ? "1px solid #ccc" : "none", paddingTop: index !== 0 ? 2 : 0 }}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item xs={3} textAlign="center">
              <Typography variant="h6">{match.team1}</Typography>
            </Grid>
            <Grid item xs={1} textAlign="center">
              <Typography variant="h6">{result(match)}</Typography>
            </Grid>
            <Grid item xs={3} textAlign="center">
              <Typography variant="h6">{match.team2}</Typography>
            </Grid>
            <Grid item xs={2} textAlign="center">
              <Typography variant="body2">{match.date}</Typography>
            </Grid>
            <Grid container item xs={12} justifyContent="space-between" sx={{ marginTop: 1 }}>
              <Grid item xs={3} textAlign="center">
                <BetButton
                  selected={selectedBets[index] === `Sieg ${match.team1}`}
                  onClick={() => handleBet(index, `Sieg ${match.team1}`)}>
                  S1
                </BetButton>
              </Grid>
              <Grid item xs={1} textAlign="center">
                <BetButton
                  selected={selectedBets[index] === "Unentschieden"}
                  onClick={() => handleBet(index, "Unentschieden")}>
                  U
                </BetButton>
              </Grid>
              <Grid item xs={3} textAlign="center">
                <BetButton
                  selected={selectedBets[index] === `Sieg ${match.team2}`}
                  onClick={() => handleBet(index, `Sieg ${match.team2}`)}>
                  S2
                </BetButton>
              </Grid>
              <Grid item xs={2} textAlign="center">
                <Typography variant="body2">{match.time}</Typography>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      ))}
    </>
  );
};

export default MatchClient;
