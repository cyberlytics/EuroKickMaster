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
  const { user } = useUser();
  const tippData = useTippData();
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
          userId: user.id, 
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
  const timeLimit = (match: MatchProps, index: number) => {
    const [day, month, year] = match.date.split(".");
    const formattedDate = `${year}-${month}-${day}`;
    const formattedTime = `${match.time}:00`;
    const dateTimeString = `${formattedDate}T${formattedTime}`;
    const targetDate = new Date(dateTimeString);
    const currentDate = new Date();
    return (
      <>
        {currentDate < targetDate ? (
          <Grid container item xs={12} alignItems="center" justifyContent="center" sx={{ marginTop: 1 }}>
            <Grid item xs={3}>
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
            {timeLimit(match, index)}
          </Grid>
        </Box>
      ))}
    </>
  );
};
export default MatchClient;
