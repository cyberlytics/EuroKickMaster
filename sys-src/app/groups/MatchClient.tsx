"use client";
import React, { useState } from "react";
import { Grid, Typography, Box, TextField } from "@mui/material";
import { MatchProps } from "./GroupMatchday";
import { Tipp } from "../server/db/interfaces";
import { insertOrUpdateTipp } from "../server/db/transactions";
import { checkForTipp, useTippData } from "../context/TippDataContext";
import BetButton from "../components/BetButton";
import { useUser } from "@clerk/nextjs";

interface MatchesProps {
  matches: MatchProps[];
}

/**
 * MatchClient component to display matches and handle betting.
 * @param matches - The MatchClient props for filling the Match with teams, scores and other data.
 * @returns JSX for MatchClient.
 */
const MatchClient = ({ matches }: MatchesProps) => {
  const tippData = useTippData();
  const { user } = useUser();

  const [homeScoreBets, setHomeScoreBets] = useState<{ [key: number]: number | undefined }>(() => {
    const initialBets: { [key: number]: number | undefined } = {};
    matches.forEach((match, index) => {
      initialBets[index] = Number(checkForTipp(tippData, match.matchID)?.split(":")[0]?.trim()) || undefined;
    });
    return initialBets;
  });

  const [awayScoreBets, setAwayScoreBets] = useState<{ [key: number]: number | undefined }>(() => {
    const initialBets: { [key: number]: number | undefined } = {};
    matches.forEach((match, index) => {
      initialBets[index] = Number(checkForTipp(tippData, match.matchID)?.split(":")[1]?.trim()) || undefined;
    });
    return initialBets;
  });

  const handleBetClick = async (index: number): Promise<void> => {
    if (user) {
      const tipp: Tipp = {
        userId: user.id,
        matchID: matches[index].matchID,
        tipp: `${homeScoreBets[index]}:${awayScoreBets[index]}`,
        wasAdded: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      try {
        await insertOrUpdateTipp(tipp);
      } catch (error) {
        console.error("Error inserting or updating tipp:", error);
      }
    } else {
      console.error("User not authenticated");
    }
  };

  const handleAwayScoreChange = (index: number, value: number) => {
    setAwayScoreBets({ ...awayScoreBets, [index]: value });
  };

  const handleHomeScoreChange = (index: number, value: number) => {
    setHomeScoreBets({ ...homeScoreBets, [index]: value });
  };

  const result = (match: MatchProps) => {
    if (match.scoreTeam1 === undefined) return "- : -";
    return `${match.scoreTeam1} : ${match.scoreTeam2}`;
  };
  /**
   * only allow bets when game didn't start yet
   */
  const isBetAllowed = (match: MatchProps): boolean => {
    const [day, month, year] = match.date.split(".");
    const formattedDate = `${year}-${month}-${day}`;
    const formattedTime = `${match.time}:00`;
    const dateTimeString = `${formattedDate}T${formattedTime}`;
    const targetDate = new Date(dateTimeString);
    const currentDate = new Date();
    return currentDate < targetDate;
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
              <Typography variant="body2">
                {match.date} {match.time}
              </Typography>
            </Grid>
            {isBetAllowed(match) && (
              <Grid container item xs={12} alignItems="center" justifyContent="center" sx={{ marginTop: 1 }}>
                <Grid item xs={4}>
                  <TextField
                    variant="outlined"
                    size="small"
                    type="number"
                    defaultValue={checkForTipp(tippData, match.matchID)?.split(":")[0]?.trim() || ""}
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
                    defaultValue={checkForTipp(tippData, match.matchID)?.split(":")[1]?.trim() || ""}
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
            )}
          </Grid>
        </Box>
      ))}
    </>
  );
};

export default MatchClient;
