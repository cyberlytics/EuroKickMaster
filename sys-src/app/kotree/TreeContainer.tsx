import React from "react";
import { Box, Grid } from "@mui/material";
import KOMatch from "./KOMatch";

// Dummy-Daten (later mit daten aus OpenLigaDB füllen)
const dummyData = {
  matches: [
    { homeTeam: "Niederlande", awayTeam: "Niederlande", date: "24.07.2024" },
    { homeTeam: "Team 3", awayTeam: "Team 4", date: "24.07.2024" },
    { homeTeam: "Team 5", awayTeam: "Team 6", date: "24.07.2024" },
    { homeTeam: "Team 7", awayTeam: "Team 8", date: "24.07.2024" },
    { homeTeam: "Team 9", awayTeam: "Team 10", date: "24.07.2024" },
    { homeTeam: "Team 11", awayTeam: "Team 12", date: "24.07.2024" },
    { homeTeam: "Team 13", awayTeam: "Team 14", date: "24.07.2024" },
    { homeTeam: "Team 15", awayTeam: "Team 16", date: "24.07.2024" },
  ],
  quarterFinals: [
    { homeTeam: "Winner 1", awayTeam: "Winner 2", date: "31.07.2024" },
    { homeTeam: "Winner 3", awayTeam: "Winner 4", date: "31.07.2024" },
    { homeTeam: "Winner 5", awayTeam: "Winner 6", date: "31.07.2024" },
    { homeTeam: "Winner 7", awayTeam: "Winner 8", date: "31.07.2024" },
  ],
  semiFinals: [
    { homeTeam: "Winner Q1", awayTeam: "Winner Q2", date: "07.08.2024" },
    { homeTeam: "Winner Q3", awayTeam: "Winner Q4", date: "07.08.2024" },
  ],
  final: {
    homeTeam: "Winner S1",
    awayTeam: "Winner S2",
    date: "14.08.2024",
    isFinal: true,
  },
};

/**
 * The complete KO Tree with all KOMatch matches. 
 * @returns JSX for KOTree.
 */
const KOTree = () => {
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
        <Grid
          item
          xs={12}
          sx={{ overflowX: "auto", whiteSpace: "nowrap", width: "100%" }}
        >
          <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
            {dummyData.matches.slice(0, 4).map((match, index) => (
              <Box
                key={index}
                sx={{
                  display: "inline-block",
                  minWidth: "200px",
                  marginRight: 2,
                }}
              >
                <KOMatch {...match} />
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
              <KOMatch {...dummyData.quarterFinals[0]} />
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
              <KOMatch {...dummyData.quarterFinals[1]} />
            </Box>
          </Box>
        </Grid>
        {/* Halbfinale - Oben */}
        <Grid item xs={12} sx={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          {dummyData.semiFinals.slice(0, 1).map((match, index) => (
            <Box
              key={index}
              sx={{
                display: "inline-block",
                minWidth: "200px",
                marginRight: 2,
              }}
            >
              <KOMatch {...match} />
            </Box>
          ))}
        </Grid>
        {/* Finale */}
        <Grid item xs={12} sx={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          <Box
            sx={{ display: "inline-block", minWidth: "200px", marginRight: 2 }}
          >
            <KOMatch {...dummyData.final} />
          </Box>
        </Grid>
        {/* Halbfinale - Unten */}
        <Grid item xs={12} sx={{ overflowX: "auto", whiteSpace: "nowrap" }}>
          {dummyData.semiFinals.slice(1).map((match, index) => (
            <Box
              key={index}
              sx={{
                display: "inline-block",
                minWidth: "200px",
                marginRight: 2,
              }}
            >
              <KOMatch {...match} />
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
              <KOMatch {...dummyData.quarterFinals[2]} />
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
              <KOMatch {...dummyData.quarterFinals[3]} />
            </Box>
          </Box>
        </Grid>
        {/* Achtelfinale - Unten */}
        <Grid
          item
          xs={12}
          sx={{ overflowX: "auto", whiteSpace: "nowrap", width: "100%" }}
        >
          <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
            {dummyData.matches.slice(4).map((match, index) => (
              <Box
                key={index}
                sx={{
                  display: "inline-block",
                  minWidth: "200px",
                  marginRight: 2,
                }}
              >
                <KOMatch {...match} />
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default KOTree;
