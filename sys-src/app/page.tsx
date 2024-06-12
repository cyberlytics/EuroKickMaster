import { ThemeProvider } from "@mui/material";
import theme from "./styles/theme";
import { MatchDataProvider } from "./context/MatchDataContext";

export default function Home() {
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
