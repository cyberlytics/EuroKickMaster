"use client";

import React, { useContext } from "react";
import { Box, Grid } from "@mui/material";
import KOMatch from "./KOMatch";
import { MatchDataContext } from "../context/MatchDataContext";

/**
 * The complete KO Tree with all KOMatch matches.
 * @returns JSX for KOTree.
 */
const KOTree = () => {
  const context = useContext(MatchDataContext);
  if (!context) {
    return <div>Lade Spiele...</div>;
  }

  const { matchData, checkForUpdate } = context;

  if (!matchData) {
    return <div>Lade Spiele...</div>;
  }

  // check for match update from round of 16 - final
  checkForUpdate(4);
  checkForUpdate(5);
  checkForUpdate(6);
  checkForUpdate(7);

  const achtelfinals = matchData[3];
  const viertlfinals = matchData[4];
  const halbfinals = matchData[5];
  const finale = matchData[6];

  const formatDateTime = (date: Date) => {
    const parsedDate = date instanceof Date ? date : new Date(date);

    const day = String(parsedDate.getDate()).padStart(2, "0");
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const hours = String(parsedDate.getHours()).padStart(2, "0");
    const minutes = String(parsedDate.getMinutes()).padStart(2, "0");

    return `${day}.${month} ${hours}:${minutes}`;
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Grid
        container
        direction="column"
        alignItems="center"
        spacing={6}
        width="100%"
      >
        {/* Achtelfinale - Oben */}
        <Grid item xs={12} sx={{ overflowX: "auto", width: "100%" }}>
          <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
            {achtelfinals.slice(0, 4).map((match: any, index: number) => (
              <Box
                key={index}
                sx={{
                  minWidth: "200px",
                  marginRight: 2,
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <KOMatch
                  matchID={match.matchID}
                  homeTeam={match.team1.teamName}
                  awayTeam={match.team2.teamName}
                  actualScoreHome={
                    match.matchIsFinished
                      ? match.matchResults[0].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    match.matchIsFinished
                      ? match.matchResults[0].pointsTeam2
                      : undefined
                  }
                  date={formatDateTime(match.matchDateTime)}
                />
              </Box>
            ))}
          </Box>
        </Grid>
        {/* Viertelfinale - Oben */}
        <Grid item xs={12} sx={{ width: "100%" }}>
          <Box
            sx={{ display: "flex", justifyContent: "center", width: "100%" }}
          >
            <Box
              sx={{
                minWidth: "200px",
                marginRight: 2,
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <KOMatch
                matchID={viertlfinals[0].matchID}
                homeTeam={viertlfinals[0].team1.teamName}
                awayTeam={viertlfinals[0].team2.teamName}
                actualScoreHome={
                  viertlfinals[0].matchIsFinished
                    ? viertlfinals[0].matchResults[0].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  viertlfinals[0].matchIsFinished
                    ? viertlfinals[0].matchResults[0].pointsTeam2
                    : undefined
                }
                date={formatDateTime(viertlfinals[0].matchDateTime)}
              />
            </Box>
            <Box
              sx={{
                minWidth: "200px",
                marginRight: 2,
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <KOMatch
                matchID={viertlfinals[2].matchID}
                homeTeam={viertlfinals[1].team1.teamName}
                awayTeam={viertlfinals[1].team2.teamName}
                actualScoreHome={
                  viertlfinals[1].matchIsFinished
                    ? viertlfinals[1].matchResults[0].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  viertlfinals[1].matchIsFinished
                    ? viertlfinals[1].matchResults[0].pointsTeam2
                    : undefined
                }
                date={formatDateTime(viertlfinals[1].matchDateTime)}
              />
            </Box>
          </Box>
        </Grid>
        {/* Halbfinale - Oben */}
        <Grid item xs={12} sx={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          {halbfinals.slice(0, 1).map((match: any, index: number) => (
            <Box
              key={index}
              sx={{
                display: "inline-block",
                minWidth: "200px",
                marginRight: 2,
              }}
            >
              <KOMatch
                matchID={match.matchID}
                homeTeam={match.team1.teamName}
                awayTeam={match.team2.teamName}
                actualScoreHome={
                  match.matchIsFinished
                    ? match.matchResults[0].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  match.matchIsFinished
                    ? match.matchResults[0].pointsTeam2
                    : undefined
                }
                date={formatDateTime(match.matchDateTime)}
              />
            </Box>
          ))}
        </Grid>
        {/* Finale */}
        <Grid item xs={12} sx={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          <Box
            sx={{ display: "inline-block", minWidth: "200px", marginRight: 2 }}
          >
            <KOMatch
             matchID={finale[0].matchID}
              homeTeam={finale[0].team1.teamName}
              awayTeam={finale[0].team2.teamName}
              actualScoreHome={
                finale[0].matchIsFinished
                  ? finale[0].matchResults[0].pointsTeam1
                  : undefined
              }
              actualScoreAway={
                finale[0].matchIsFinished
                  ? finale[0].matchResults[0].pointsTeam2
                  : undefined
              }
              date={formatDateTime(finale[0].matchDateTime)}
              isFinal={true}
            />
          </Box>
        </Grid>
        {/* Halbfinale - Unten */}
        <Grid item xs={12} sx={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          {halbfinals.slice(1).map((match: any, index: number) => (
            <Box
              key={index}
              sx={{
                display: "inline-block",
                minWidth: "200px",
                marginRight: 2,
              }}
            >
              <KOMatch
                matchID={match.matchID}
                homeTeam={match.team1.teamName}
                awayTeam={match.team2.teamName}
                actualScoreHome={
                  match.matchIsFinished
                    ? match.matchResults[0].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  match.matchIsFinished
                    ? match.matchResults[0].pointsTeam2
                    : undefined
                }
                date={formatDateTime(match.matchDateTime)}
              />
            </Box>
          ))}
        </Grid>
        {/* Viertelfinale - Unten */}
        <Grid item xs={12} sx={{ width: "100%" }}>
          <Box
            sx={{ display: "flex", justifyContent: "center", width: "100%" }}
          >
            <Box
              sx={{
                minWidth: "200px",
                marginRight: 2,
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <KOMatch
                matchID={viertlfinals[2].matchID}
                homeTeam={viertlfinals[2].team1.teamName}
                awayTeam={viertlfinals[2].team2.teamName}
                actualScoreHome={
                  viertlfinals[2].matchIsFinished
                    ? viertlfinals[2].matchResults[0].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  viertlfinals[2].matchIsFinished
                    ? viertlfinals[2].matchResults[0].pointsTeam2
                    : undefined
                }
                date={formatDateTime(viertlfinals[2].matchDateTime)}
              />
            </Box>
            <Box
              sx={{
                minWidth: "200px",
                marginRight: 2,
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <KOMatch
                matchID={viertlfinals[3].matchID}
                homeTeam={viertlfinals[3].team1.teamName}
                awayTeam={viertlfinals[3].team2.teamName}
                actualScoreHome={
                  viertlfinals[3].matchIsFinished
                    ? viertlfinals[3].matchResults[0].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  viertlfinals[3].matchIsFinished
                    ? viertlfinals[3].matchResults[0].pointsTeam2
                    : undefined
                }
                date={formatDateTime(viertlfinals[2].matchDateTime)}
              />
            </Box>
          </Box>
        </Grid>
        {/* Achtelfinale - Unten */}
        <Grid item xs={12} sx={{ overflowX: "auto", width: "100%" }}>
          <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
            {achtelfinals.slice(4).map((match: any, index: number) => (
              <Box
                key={index}
                sx={{
                  minWidth: "200px",
                  marginRight: 2,
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <KOMatch
                  matchID={match.matchID}
                  homeTeam={match.team1.teamName}
                  awayTeam={match.team2.teamName}
                  actualScoreHome={
                    match.matchIsFinished
                      ? match.matchResults[0].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    match.matchIsFinished
                      ? match.matchResults[0].pointsTeam2
                      : undefined
                  }
                  date={formatDateTime(match.matchDateTime)}
                />
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default KOTree;
