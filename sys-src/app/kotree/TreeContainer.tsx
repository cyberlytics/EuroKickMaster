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
    return <div data-testid="tree-container">Lade Spiele...</div>;
  }

  const { matchData, checkForUpdate } = context;

  if (!matchData) {
    return <div data-testid="tree-container">Lade Spiele...</div>;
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

  console.log(achtelfinals);

  return (
    <Box data-testid="tree-container" sx={{ padding: 2 }}>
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
                  matchID={achtelfinals[7].matchID}
                  homeTeam={achtelfinals[7].team1.teamName}
                  awayTeam={achtelfinals[7].team2.teamName}
                  actualScoreHome={
                    achtelfinals[7].matchIsFinished
                      ? achtelfinals[7].matchResults[achtelfinals[7].matchResults.length - 1].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    achtelfinals[7].matchIsFinished
                      ? achtelfinals[7].matchResults[achtelfinals[7].matchResults.length - 1].pointsTeam2
                      : undefined
                  }
                  date={achtelfinals[7].matchDateTime}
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
                  matchID={achtelfinals[6].matchID}
                  homeTeam={achtelfinals[6].team1.teamName}
                  awayTeam={achtelfinals[6].team2.teamName}
                  actualScoreHome={
                    achtelfinals[6].matchIsFinished
                      ? achtelfinals[6].matchResults[achtelfinals[6].matchResults.length - 1].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    achtelfinals[6].matchIsFinished
                      ? achtelfinals[6].matchResults[achtelfinals[6].matchResults.length - 1].pointsTeam2
                      : undefined
                  }
                  date={achtelfinals[6].matchDateTime}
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
                  matchID={achtelfinals[2].matchID}
                  homeTeam={achtelfinals[2].team1.teamName}
                  awayTeam={achtelfinals[2].team2.teamName}
                  actualScoreHome={
                    achtelfinals[2].matchIsFinished
                      ? achtelfinals[2].matchResults[achtelfinals[2].matchResults.length - 1].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    achtelfinals[2].matchIsFinished
                      ? achtelfinals[2].matchResults[achtelfinals[2].matchResults.length - 1].pointsTeam2
                      : undefined
                  }
                  date={achtelfinals[2].matchDateTime}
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
                  matchID={achtelfinals[0].matchID}
                  homeTeam={achtelfinals[0].team1.teamName}
                  awayTeam={achtelfinals[0].team2.teamName}
                  actualScoreHome={
                    achtelfinals[0].matchIsFinished
                      ? achtelfinals[0].matchResults[achtelfinals[0].matchResults.length - 1].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    achtelfinals[0].matchIsFinished
                      ? achtelfinals[0].matchResults[achtelfinals[0].matchResults.length - 1].pointsTeam2
                      : undefined
                  }
                  date={achtelfinals[0].matchDateTime}
                />
              </Box>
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
                matchID={viertlfinals[3].matchID}
                homeTeam={viertlfinals[3].team1.teamName}
                awayTeam={viertlfinals[3].team2.teamName}
                actualScoreHome={
                  viertlfinals[3].matchIsFinished
                    ? viertlfinals[3].matchResults[viertlfinals[3].matchResults.length - 1].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  viertlfinals[3].matchIsFinished
                    ? viertlfinals[3].matchResults[viertlfinals[3].matchResults.length - 1].pointsTeam2
                    : undefined
                }
                date={viertlfinals[3].matchDateTime}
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
                homeTeam={viertlfinals[2].team1.teamName}
                awayTeam={viertlfinals[2].team2.teamName}
                actualScoreHome={
                  viertlfinals[2].matchIsFinished
                    ? viertlfinals[2].matchResults[viertlfinals[2].matchResults.length - 1].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  viertlfinals[2].matchIsFinished
                    ? viertlfinals[2].matchResults[viertlfinals[2].matchResults.length - 1].pointsTeam2
                    : undefined
                }
                date={viertlfinals[2].matchDateTime}
              />
            </Box>
          </Box>
        </Grid>
        {/* Halbfinale - Oben */}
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
                    ? match.matchResults[match.matchResults.length - 1].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  match.matchIsFinished
                    ? match.matchResults[match.matchResults.length - 1].pointsTeam2
                    : undefined
                }
                date={match.matchDateTime}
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
                  ? finale[0].matchResults[finale[0].matchResults.length - 1].pointsTeam1
                  : undefined
              }
              actualScoreAway={
                finale[0].matchIsFinished
                  ? finale[0].matchResults[finale[0].matchResults.length - 1].pointsTeam2
                  : undefined
              }
              date={finale[0].matchDateTime}
              isFinal={true}
            />
          </Box>
        </Grid>
        {/* Halbfinale - Unten */}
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
                    ? match.matchResults[match.matchResults.length - 1].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  match.matchIsFinished
                    ? match.matchResults[match.matchResults.length - 1].pointsTeam2
                    : undefined
                }
                date={match.matchDateTime}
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
                matchID={viertlfinals[1].matchID}
                homeTeam={viertlfinals[1].team1.teamName}
                awayTeam={viertlfinals[1].team2.teamName}
                actualScoreHome={
                  viertlfinals[1].matchIsFinished
                    ? viertlfinals[1].matchResults[viertlfinals[1].matchResults.length - 1].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  viertlfinals[1].matchIsFinished
                    ? viertlfinals[1].matchResults[viertlfinals[1].matchResults.length - 1].pointsTeam2
                    : undefined
                }
                date={viertlfinals[1].matchDateTime}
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
                matchID={viertlfinals[0].matchID}
                homeTeam={viertlfinals[0].team1.teamName}
                awayTeam={viertlfinals[0].team2.teamName}
                actualScoreHome={
                  viertlfinals[0].matchIsFinished
                    ? viertlfinals[0].matchResults[viertlfinals[0].matchResults.length - 1].pointsTeam1
                    : undefined
                }
                actualScoreAway={
                  viertlfinals[0].matchIsFinished
                    ? viertlfinals[0].matchResults[viertlfinals[0].matchResults.length - 1].pointsTeam2
                    : undefined
                }
                date={viertlfinals[0].matchDateTime}
              />
            </Box>
          </Box>
        </Grid>
        {/* Achtelfinale - Unten */}
        <Grid item xs={12} sx={{ overflowX: "auto", width: "100%" }}>
          <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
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
                  matchID={achtelfinals[5].matchID}
                  homeTeam={achtelfinals[5].team1.teamName}
                  awayTeam={achtelfinals[5].team2.teamName}
                  actualScoreHome={
                    achtelfinals[5].matchIsFinished
                      ? achtelfinals[5].matchResults[achtelfinals[5].matchResults.length - 1].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    achtelfinals[5].matchIsFinished
                      ? achtelfinals[5].matchResults[achtelfinals[5].matchResults.length - 1].pointsTeam2
                      : undefined
                  }
                  date={achtelfinals[5].matchDateTime}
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
                    matchID={achtelfinals[4].matchID}
                  homeTeam={achtelfinals[4].team1.teamName}
                  awayTeam={achtelfinals[4].team2.teamName}
                  actualScoreHome={
                    achtelfinals[4].matchIsFinished
                      ? achtelfinals[4].matchResults[achtelfinals[4].matchResults.length - 1].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    achtelfinals[4].matchIsFinished
                      ? achtelfinals[4].matchResults[achtelfinals[4].matchResults.length - 1].pointsTeam2
                      : undefined
                  }
                  date={achtelfinals[4].matchDateTime}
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
                    matchID={achtelfinals[3].matchID}
                  homeTeam={achtelfinals[3].team1.teamName}
                  awayTeam={achtelfinals[3].team2.teamName}
                  actualScoreHome={
                    achtelfinals[3].matchIsFinished
                      ? achtelfinals[3].matchResults[achtelfinals[3].matchResults.length - 1].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    achtelfinals[3].matchIsFinished
                      ? achtelfinals[3].matchResults[achtelfinals[3].matchResults.length - 1].pointsTeam2
                      : undefined
                  }
                  date={achtelfinals[3].matchDateTime}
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
                  matchID={achtelfinals[1].matchID}
                  homeTeam={achtelfinals[1].team1.teamName}
                  awayTeam={achtelfinals[1].team2.teamName}
                  actualScoreHome={
                    achtelfinals[1].matchIsFinished
                      ? achtelfinals[1].matchResults[achtelfinals[1].matchResults.length - 1].pointsTeam1
                      : undefined
                  }
                  actualScoreAway={
                    achtelfinals[1].matchIsFinished
                      ? achtelfinals[1].matchResults[achtelfinals[1].matchResults.length - 1].pointsTeam2
                      : undefined
                  }
                  date={achtelfinals[1].matchDateTime}
                />
              </Box>

          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default KOTree;
