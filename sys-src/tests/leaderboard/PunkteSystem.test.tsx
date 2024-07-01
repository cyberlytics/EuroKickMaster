import React from 'react';
import { render, waitFor } from '@testing-library/react';
import { MatchDataContext } from '../../app/context/MatchDataContext';
import { useCheckResultsAndUpdatePoints } from '../../app/leaderboard/PunkteSystem';
import { vi, describe, it, beforeEach, expect } from 'vitest';
import { ClerkProvider } from "@clerk/nextjs";
import { useUser } from '@clerk/nextjs';
import { getAllPlayersWithTipps, updateTippWasAdded, updatePlayerPoints } from '../../app/server/db/transactions';

// Mock-Daten und -Funktionen
const mockMatchDataContextValue = {
  matchData: [
    [{ matchID: 1, matchIsFinished: true, matchResults: [{ pointsTeam1: 1, pointsTeam2: 0 }] }]
  ],
  checkForUpdate: (matchday: number) => {}
};

vi.mock('@clerk/nextjs', () => ({
  useUser: vi.fn(() => ({ id: 'user1' }))
}));

vi.mock('../../app/server/db/transactions', () => ({
  getAllPlayersWithTipps: vi.fn(() => ({
    players: [{ userId: 'user1', name: 'Test User', email: 'test@example.com', points: 0 }],
    tips: [{ userId: 'user1', matchID: 1, tipp: '1:0', wasAdded: false }]
  })),
  updateTippWasAdded: vi.fn(),
  updatePlayerPoints: vi.fn()
}));

describe('useCheckResultsAndUpdatePoints', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should update points correctly when match result matches tipp', async () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    const TestComponent = () => {
      useCheckResultsAndUpdatePoints();
      return null;
    };

    render(
      <MatchDataContext.Provider value={mockMatchDataContextValue}>
        <ClerkProvider>
          <TestComponent />
        </ClerkProvider>
      </MatchDataContext.Provider>
    );
    // Warte auf asynchrone Effekte
    await waitFor(() => {
      expect(vi.mocked(updateTippWasAdded)).toHaveBeenCalledWith('user1', 1);
      expect(vi.mocked(updatePlayerPoints)).toHaveBeenCalledWith('user1', 3);
      
    });
    }
  });

  it('should not update points when match result does not match tipp', async () => {
    vi.mocked(require('../../app/server/db/transactions').getAllPlayersWithTipps).mockImplementationOnce(() => ({
      players: [{ userId: 'user1', name: 'Test User', email: 'test@example.com', points: 0 }],
      tips: [{ userId: 'user1', matchID: 1, tipp: '2:1', wasAdded: false }]
    }));

    const TestComponent = () => {
      useCheckResultsAndUpdatePoints();
      return null;
    };

    render(
      <MatchDataContext.Provider value={mockMatchDataContextValue}>
        <ClerkProvider>
          <TestComponent />
        </ClerkProvider>
      </MatchDataContext.Provider>
    );

    // Warte auf asynchrone Effekte
    await waitFor(() => {
      expect(vi.mocked(updateTippWasAdded)).not.toHaveBeenCalled();
      expect(vi.mocked(updatePlayerPoints)).not.toHaveBeenCalled();
    });
  });

  it('should handle errors gracefully', async () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    vi.mocked(getAllPlayersWithTipps).mockImplementationOnce(() => {
      throw new Error('Mock error');
    });

    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const TestComponent = () => {
      useCheckResultsAndUpdatePoints();
      return null;
    };

    render(
      <MatchDataContext.Provider value={mockMatchDataContextValue}>
        <ClerkProvider>
          <TestComponent />
        </ClerkProvider>
      </MatchDataContext.Provider>
    );

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalledWith(expect.any(Error));
    });
  }
  });
});
