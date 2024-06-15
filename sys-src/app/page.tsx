"use client";
import { ThemeProvider } from "@mui/material";
import theme from "./styles/theme";
import { MatchDataProvider } from "./context/MatchDataContext";
import useCheckIfUserCreated from "./server/checkUser";

export default function Home() {
  useCheckIfUserCreated();

  return (
    <ThemeProvider theme={theme}>
      <MatchDataProvider>
        <main>
          <h1>Euro Kick Master</h1>
        </main>
      </MatchDataProvider>
    </ThemeProvider>
  );
}
