"use client";

import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import React, { useState } from "react";

interface KOMatchProps {
  homeTeam?: string;
  awayTeam?: string;
  actualScoreHome?: number;
  actualScoreAway?: number;
  date?: string;
  isFinal?: boolean;
}

/**
 * Component rendering a KO Match with input fields for the bet.
 * @param props - The KOMatchProps props for filling the Match with teams and scores.
 * @returns JSX for KOMatch.
 */
const KOMatch = (props: KOMatchProps) => {
  const [homeScoreBet, setHomeScoreBet] = useState<number | undefined>();
  const [awayScoreBet, setAwayScoreBet] = useState<number | undefined>();

  const handleBetClick = () => {
    // TODO save to database if both boxes valid numbers
    // TODO feedback after successfull bet
    console.log("Bet " + homeScoreBet + " - " + awayScoreBet);
  }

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
                variant="outlined"
                size="small"
                type="number"
                value={homeScoreBet ?? ""}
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
                variant="outlined"
                size="small"
                type="number"
                value={awayScoreBet ?? ""}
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
            {props.date ? props.date : "-"}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="small"
            fullWidth
            onClick={handleBetClick}
            sx={{
                height: "32px",
                minWidth: "unset",
                padding: "0 8px",
                marginTop: "16px",
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: "14px"
              }}
          >
            Bet
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default KOMatch;
