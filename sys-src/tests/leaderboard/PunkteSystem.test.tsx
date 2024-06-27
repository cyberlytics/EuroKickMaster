// PunkteSystem.test.tsx

import React from 'react';
import { render, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { useContext } from 'react';
import { MatchDataContext } from '../../app/context/MatchDataContext';
import { useUser } from '@clerk/nextjs';
import PointsUpdater from '../../app/leaderboard/PunkteSystem';
import { updatePlayerPoints, updateTippWasAdded, getAllPlayersWithTipps } from '../../app/server/db/transactions';

jest.mock('@clerk/nextjs', () => ({
  useUser: jest.fn(),
}));

jest.mock('../../app/server/db/transactions', () => ({
  updatePlayerPoints: jest.fn(),
  updateTippWasAdded: jest.fn(),
  getAllPlayersWithTipps: jest.fn(),
}));

const mockUser = {
  id: 'user1',
};

const mockMatchDataContext = {
  matchData: [
    [
      {
        matchID: 'match1',
        matchIsFinished: true,
        matchResults: [
          { pointsTeam1: 2, pointsTeam2: 1 },
        ],
      },
    ],
  ],
  checkForUpdate: jest.fn(),
};

const mockPlayersWithTipps = [
  {
    player: { userId: 'user1', points: 0 },
    tipps: [
      { userId: 'user1', matchID: 'match1', tipp: '2:1', wasAdded: false },
    ],
  },
];

describe('PointsUpdater', () => {
  beforeEach(() => {
    (useUser as jest.Mock).mockReturnValue({ user: mockUser });
    (getAllPlayersWithTipps as jest.Mock).mockResolvedValue(mockPlayersWithTipps);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('updates points correctly for exact match result', async () => {
    render(
      <MatchDataContext.Provider value={mockMatchDataContext}>
        <PointsUpdater />
      </MatchDataContext.Provider>
    );

    await waitFor(() => {
      expect(updateTippWasAdded).toHaveBeenCalledWith('user1', 'match1');
      expect(updatePlayerPoints).toHaveBeenCalledWith('user1', 3);
    });
  });

  it('updates points correctly for correct goal difference', async () => {
    mockPlayersWithTipps[0].tipps[0].tipp = '1:0'; 

    render(
      <MatchDataContext.Provider value={mockMatchDataContext}>
        <PointsUpdater />
      </MatchDataContext.Provider>
    );

    await waitFor(() => {
      expect(updateTippWasAdded).toHaveBeenCalledWith('user1', 'match1');
      expect(updatePlayerPoints).toHaveBeenCalledWith('user1', 2);
    });
  });

  it('updates points correctly for correct winner', async () => {
    mockPlayersWithTipps[0].tipps[0].tipp = '3:2'; 

    render(
      <MatchDataContext.Provider value={mockMatchDataContext}>
        <PointsUpdater />
      </MatchDataContext.Provider>
    );

    await waitFor(() => {
      expect(updateTippWasAdded).toHaveBeenCalledWith('user1', 'match1');
      expect(updatePlayerPoints).toHaveBeenCalledWith('user1', 1);
    });
  });

  it('does not update points for incorrect tip', async () => {
    mockPlayersWithTipps[0].tipps[0].tipp = '0:0'; 

    render(
      <MatchDataContext.Provider value={mockMatchDataContext}>
        <PointsUpdater />
      </MatchDataContext.Provider>
    );

    await waitFor(() => {
      expect(updateTippWasAdded).toHaveBeenCalledWith('user1', 'match1');
      expect(updatePlayerPoints).toHaveBeenCalledWith('user1', 0);
    });
  });
});
