"use client";

import { Box, Grid, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { insertOrUpdateTipp } from "../server/db/transactions";
import { useUser } from "@clerk/nextjs";
import { Tipp } from "../server/db/interfaces";
import { checkForTipp, useTippData } from "../context/TippDataContext";
import BetButton from "../components/BetButton";

interface KOMatchProps {
  matchID: number;
  homeTeam?: string;
  awayTeam?: string;
  actualScoreHome?: number;
  actualScoreAway?: number;
  date: Date;
  isFinal?: boolean;
}

/**
 * Component rendering a KO Match with input fields for the bet.
 * @param props - The KOMatchProps props for filling the Match with teams and scores.
 * @returns JSX for KOMatch.
 */
const KOMatch = (props: KOMatchProps) => {
  const { user } = useUser();
  const tippData = useTippData();
  const isBetDisabled = props.homeTeam === "noch offen" || props.awayTeam === "noch offen" || Date.now() > new Date(props.date).getTime();
  const [homeScoreBet, setHomeScoreBet] = useState<number | undefined>(
    Number(checkForTipp(tippData, props.matchID)?.split(':')[0]?.trim()) || undefined
  );

  const [awayScoreBet, setAwayScoreBet] = useState<number | undefined>(
    Number(checkForTipp(tippData, props.matchID)?.split(':')[1]?.trim()) || undefined
  );

  const handleBetClick = (): Promise<void> => {
    return new Promise<void>((resolve, reject) => {
      if (user) {
        const tipp: Tipp = {
          userId: user.id, 
          matchID: props.matchID,
          tipp: `${homeScoreBet}:${awayScoreBet}`,
          createdAt: new Date(), 
          updatedAt: new Date(),
          wasAdded: false, 
        };
        insertOrUpdateTipp(tipp)
          .then(() => resolve())
          .catch((error) => reject(error));
      } else {
        reject(new Error("User not authenticated"));
      }
    });
  };

  const formatDateTime = (date: Date) => {
    const parsedDate = date instanceof Date ? date : new Date(date);

    const day = String(parsedDate.getDate()).padStart(2, "0");
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const hours = String(parsedDate.getHours()).padStart(2, "0");
    const minutes = String(parsedDate.getMinutes()).padStart(2, "0");

    return `${day}.${month} ${hours}:${minutes}`;
  };

  return (
    <Box
      sx={{
        border: 1,
        background: props.isFinal ? "gold" : "white",
        borderColor: props.isFinal? "white" : "grey.300",
        borderRadius: 2,
        color: "black",
        p: 1,
        width: "100%",
        maxWidth: props.isFinal ? "600px" : "400px",
      }}
    >
      <Grid container spacing={1}>
        <Grid item xs={8}>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Typography variant="body1" textAlign="center" sx={{ fontSize: props.isFinal ? "16px" : "14px" }}>
                {props.homeTeam ? props.homeTeam : "TBD"}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body1" textAlign="center" sx={{ fontSize: props.isFinal ? "16px" : "14px" }}>
                {props.awayTeam ? props.awayTeam : "TBD"}
              </Typography>
            </Grid>
          </Grid>
          <Grid container spacing={1} alignItems="center" mt={1}>
            <Grid item xs={6}>
              <TextField
                disabled={isBetDisabled}
                variant="outlined"
                size="small"
                type="number"
                defaultValue={checkForTipp(tippData,props.matchID)?.split(':')[0]?.trim() || ''}
                onChange={(e) => setHomeScoreBet(Number(e.target.value))}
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
            <Grid item xs={6}>
              <TextField
                disabled={isBetDisabled}
                variant="outlined"
                size="small"
                type="number"
                defaultValue={checkForTipp(tippData,props.matchID)?.split(':')[1]?.trim() || ''}
                onChange={(e) => setAwayScoreBet(Number(e.target.value))}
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
          </Grid>
          <Grid container spacing={1} alignItems="center" mt={1}>
            <Grid item xs={12}>
              <Typography variant="body2" textAlign="center" sx={{ fontSize: props.isFinal ? "16px" : "14px" }}>
                {props.actualScoreHome !== undefined && props.actualScoreAway !== undefined
                  ? `${props.actualScoreHome} : ${props.actualScoreAway}`
                  : "- : -"}
              </Typography>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={4}>
          <Typography variant="body1" textAlign="center" sx={{ fontSize: props.isFinal ? "16px" : "14px" }}>
            {props.date ? formatDateTime(props.date) : "-"}
          </Typography>
          <Box sx={{mt: 2}}>
            <BetButton index={0} isDisabled={isBetDisabled} handleBetClick={handleBetClick} />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default KOMatch;
