"use client";
import React from 'react';
import { render, screen,waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import Home from '../app/page'; // Passe den Pfad entsprechend deiner Projektstruktur an
import { ThemeProvider } from '@mui/material';
import theme from '../app/styles/theme'; // Passe den Pfad entsprechend deiner Projektstruktur an
import { MatchDataProvider } from '../app/context/MatchDataContext';
import useCheckIfUserCreated from '../app/server/checkUser'; // Passe den Pfad entsprechend deiner Projektstruktur an
import { ClerkProvider } from '@clerk/nextjs';


// Mock für next/link
vi.mock('next/link', async () => {
  const actual = await vi.importActual('next/link');
  return {
    ...actual,
    default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  };
});

describe('Home Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it('renders main page with correct sections and links', async () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <Home />
        </ClerkProvider>
      );

      // Assertions für Hauptüberschriften und Abschnitte
      expect(screen.getByText(/Euro Kick Master/i)).toBeInTheDocument(); // Hauptüberschrift
      expect(screen.getByText(/Willkommen zu Euro Kick Master!/i)).toBeInTheDocument(); // Untertitel
      expect(screen.getByText(/Gruppenphase/i)).toBeInTheDocument(); // Abschnittstitel
      expect(screen.getByText(/Turnierbaum/i)).toBeInTheDocument(); // Abschnittstitel
      expect(screen.getByText(/Rangliste/i)).toBeInTheDocument(); // Abschnittstitel
      expect(screen.getByText(/Support/i)).toBeInTheDocument(); // Abschnittstitel

      // Assertions für Links
      expect(screen.getByRole('link', { name: /Gruppenphase/i })).toHaveAttribute('href', '/groups');
      expect(screen.getByRole('link', { name: /Turnierbaum/i })).toHaveAttribute('href', '/kotree');
      expect(screen.getByRole('link', { name: /Rangliste/i })).toHaveAttribute('href', '/leaderboard');

      // Assertions für den Support-Abschnitt
      expect(screen.getByText(/Wenn Sie Fragen oder Probleme haben/i)).toBeInTheDocument();
      expect(screen.getByText(/Viel Spaß und viel Erfolg bei Ihrem Euro Kick Master!/i)).toBeInTheDocument();

      // Mock-Funktion für useCheckIfUserCreated prüfen
      expect(useCheckIfUserCreated).toHaveBeenCalled();
    }
  });
});
