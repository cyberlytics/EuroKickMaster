import Leaderboard from "./leaderboard/page";
import { ThemeProvider } from "@mui/material";
import theme from "./styles/theme";


export default function Home() {
  return (
    <ThemeProvider theme={theme}>
      <main>
        <h1>Euro Kick Master</h1>
        <Leaderboard></Leaderboard>
      </main>
    </ThemeProvider>
  );
}
