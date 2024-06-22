"use client";
import React, { useState } from "react";
import { Grid, Typography, Box, TextField, Button } from "@mui/material";
import { MatchProps } from "./GroupMatchday";
import { Tipp } from "../server/db/interfaces";
import { insertOrUpdateTipp } from "../server/db/transactions";
import { checkForTipp, useTippData } from "../context/TippDataContext";
import BetButton from "../components/BetButton";
import { getUser } from "../server/checkUser";

interface Props {
  matches: MatchProps[];
}

const MatchClient = ({ matches }: Props) => {
  const tippData = useTippData();
  const user = getUser();
    const [homeScoreBets, setHomeScoreBets] = useState<{ [key: number]: number | undefined }>(() => {
      const initialBets: { [key: number]: number | undefined } = {};
      matches.forEach((match, index) => {
        initialBets[index] = Number(checkForTipp(tippData, match.matchID)?.split(':')[0]?.trim()) || undefined;
      });
      return initialBets;
    });
  
    const [awayScoreBets, setAwayScoreBets] = useState<{ [key: number]: number | undefined }>(() => {
      const initialBets: { [key: number]: number | undefined } = {};
      matches.forEach((match, index) => {
        initialBets[index] = Number(checkForTipp(tippData, match.matchID)?.split(':')[1]?.trim()) || undefined;
      });
      return initialBets;
    });

  const handleBetClick = (index: number): Promise<void> => {
    return new Promise<void>((resolve, reject) => {
      if (user.userId) {
        const tipp: Tipp = {
          userId: user.userId, 
          matchID: matches[index].matchID,
          tipp: `${homeScoreBets[index]}:${awayScoreBets[index]}`,
          wasAdded: false,
          createdAt: new Date(), 
          updatedAt: new Date(), 
        };
        insertOrUpdateTipp(tipp)
          .then(() => resolve())
          .catch((error) => reject(error));
      } else {
        reject(new Error("User not authenticated"));
      }
    });
  };

  const handleAwayScoreChange = (index: number, value: number) => {
    setAwayScoreBets({ ...awayScoreBets, [index]: value });
  };

  const handleHomeScoreChange = (index: number, value: number) => {
    setHomeScoreBets({ ...homeScoreBets, [index]: value });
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
          sx={{ marginTop: 2, borderTop: index !== 0 ? "1px solid #ccc" : "none", paddingTop: index !== 0 ? 2 : 0 }}
        >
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
              <Typography variant="body2">{match.date} {match.time}</Typography>
            </Grid>
            <Grid container item xs={12} alignItems="center" justifyContent="center" sx={{ marginTop: 1 }}>
              <Grid item xs={4}>
              <TextField
                  variant="outlined"
                  size="small"
                  type="number"
                  defaultValue={checkForTipp(tippData, match.matchID)?.split(':')[0]?.trim() || ''}
                  onChange={(e) => handleHomeScoreChange(index, Number(e.target.value))}
                  inputProps={{ style: { textAlign: "center" }, min: 0 }}
                  fullWidth
                  sx={{
                    height: "32px",
                    "& .MuiOutlinedInput-root": {
                      height: "100%",
                      "& input": {
                        padding: "8px",
                        height: "16px",
                        textAlign: "center",
                      },
                    },
                    margin: "0px",
                  }}
                />
              </Grid>
              <Grid item xs={1}></Grid>
              <Grid item xs={4}>
              <TextField
                  variant="outlined"
                  size="small"
                  type="number"
                  defaultValue={checkForTipp(tippData, match.matchID)?.split(':')[1]?.trim() || ''}
                  onChange={(e) => handleAwayScoreChange(index, Number(e.target.value))}
                  inputProps={{ style: { textAlign: "center" }, min: 0 }}
                  fullWidth
                  sx={{
                    height: "32px",
                    "& .MuiOutlinedInput-root": {
                      height: "100%",
                      "& input": {
                        padding: "8px",
                        height: "16px",
                        textAlign: "center",
                      },
                    },
                    margin: "0px",
                  }}
                />
              </Grid>
              <Grid item xs={1}></Grid>
              <Grid item xs={2} textAlign="center">
              <BetButton index={index} handleBetClick={handleBetClick} />
              </Grid>
            </Grid>
          </Grid>
        </Box>
      ))}
    </>
  );
};
export default MatchClient;
