"use client";
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import Home from '../app/page';
import useCheckIfUserCreated from '../app/server/checkUser';
import { ClerkProvider } from '@clerk/nextjs';

vi.mock('next/navigation', async () => {
  const actual = await vi.importActual('next/navigation');
  return {
    ...actual,
    useRouter: vi.fn(() => ({
      push: vi.fn(),
      replace: vi.fn(),
    })),
    useSearchParams: vi.fn(() => ({
    })),
    usePathname: vi.fn(),
  };
}); 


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
      expect(screen.getAllByText(/Euro Kick Master/i)).not.toBeUndefined();
      expect(screen.getByText(/Willkommen zu Euro Kick Master!/i)).toBeInTheDocument();
      expect(screen.getAllByText(/Gruppenphase/i)).not.toBeUndefined();
      expect(screen.getAllByText(/Turnierbaum/i)).not.toBeUndefined();
      expect(screen.getAllByText(/Rangliste/i)).not.toBeUndefined();
      expect(screen.getAllByText(/Support/i)).not.toBeUndefined();
      // Assertions für den Support-Abschnitt
      expect(screen.getByText(/Wenn Sie Fragen oder Probleme haben/i)).toBeInTheDocument();
      expect(screen.getByText(/Viel Spaß und viel Erfolg bei Ihrem Euro Kick Master!/i)).toBeInTheDocument();
    }
  });
});
