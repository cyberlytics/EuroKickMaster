"use client";
import { ThemeProvider } from "@mui/material";
import theme from "./styles/theme";
import { MatchDataProvider } from "./context/MatchDataContext";
import useCheckIfUserCreated, { getUser } from "./server/checkUser";
import Link from 'next/link';

export default function Home() {
  const { userId, email, username } = getUser(); // Retrieve user information

  useCheckIfUserCreated({ userId, email, username }); // Pass user information to the hook


  return (
    <ThemeProvider theme={theme}>
      <MatchDataProvider>
        <main style={{ padding: '1em', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5em', marginBottom: '0.5em' }}>Euro Kick Master</h1>
          <section style={{ marginTop: '1em' }}>
            <h2 style={{ fontSize: '2em', marginBottom: '0.5em' }}>Willkommen zu Euro Kick Master!</h2>
            <p>Hier ist eine kurze Anleitung, um Ihnen den Einstieg zu erleichtern:</p>
            
            <h3 style={{ fontSize: '1.5em', marginBottom: '0.25em' }}><Link href="/groups">Gruppenphase</Link></h3>
            <p>In der Gruppenphase können Sie die Gruppeneinteilungen und die aktuellen Punktestände der Teams sehen. Beobachten Sie, welche Teams es in die K.O.-Runde schaffen.</p>
            
            <h3 style={{ fontSize: '1.5em', marginBottom: '0.25em' }}><Link href="/kotree">Turnierbaum</Link></h3>
            <p>Verfolgen Sie den Fortschritt des Turniers im Turnierbaum. Hier sehen Sie, welche Teams gegeneinander antreten und wer sich für die nächste Runde qualifiziert hat.</p>
            
            <h3 style={{ fontSize: '1.5em', marginBottom: '0.25em' }}><Link href="/leaderboard">Rangliste</Link></h3>
            <p>Die Rangliste sehen Sie wer die besten Tippergebnisse erzielt hat.</p>
            
            <h3 style={{ fontSize: '1.5em', marginBottom: '0.25em' }}>Support</h3>
            <p>Wenn Sie Fragen oder Probleme haben, wenden Sie sich bitte an unseren Support. Wir sind hier, um Ihnen zu helfen!</p>
            
            <p>Viel Spaß und viel Erfolg bei Ihrem Euro Kick Master!</p>
          </section>
        </main>
      </MatchDataProvider>
    </ThemeProvider>
  );
}
