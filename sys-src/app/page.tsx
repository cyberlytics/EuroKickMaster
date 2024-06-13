import { ThemeProvider } from "@mui/material";
import theme from "./styles/theme";
import { MatchDataProvider } from "./context/MatchDataContext";
import Link from 'next/link';

export default function Home() {
  return (
    <ThemeProvider theme={theme}>
      <MatchDataProvider>
        <main style={{ padding: '1em' }}>
          <h1>Euro Kick Master</h1>
          <section>
            <h2>Willkommen zu Euro Kick Master!</h2>
            <p>Hier ist eine kurze Anleitung, um Ihnen den Einstieg zu erleichtern:</p>
            
            <h3><Link href="/kotree">Turnierbaum</Link></h3>
            <p>In der Gruppenphase können Sie die Gruppeneinteilungen und die aktuellen Punktestände der Teams sehen. Beobachten Sie, welche Teams es in die K.O.-Runde schaffen.</p>
            
            <h3><Link href="/kotree">Turnierbaum</Link></h3>
            <p>Verfolgen Sie den Fortschritt des Turniers im Turnierbaum. Hier sehen Sie, welche Teams gegeneinander antreten und wer sich für die nächste Runde qualifiziert hat.</p>
            
            <h3><Link href="/leaderboard">Rangliste</Link></h3>
            <p>Die Rangliste sehen Sie wer die besten Tippergebnisse erztiehlt hat</p>
            
            <h3>Support</h3>
            <p>Wenn Sie Fragen oder Probleme haben, wenden Sie sich bitte an unseren Support. Wir sind hier, um Ihnen zu helfen!</p>
            
            <p>Viel Spaß und viel Erfolg bei eurem Euro Kick Master!</p>
          </section>
        </main>
      </MatchDataProvider>
    </ThemeProvider>
  );
}
