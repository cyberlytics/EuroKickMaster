import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getTippsByUserId } from '../../app/server/db/transactions';
import { TippDataProvider, checkForTipp, useTippData } from '../../app/context/TippDataContext';
import { Tipp } from '../../app/server/db/interfaces';
import { ClerkProvider } from '@clerk/nextjs';
import dotenv from "dotenv";

dotenv.config();

vi.mock('../../app/server/db/transactions', () => ({
  getTippsByUserId: vi.fn(),
}));

// a mock router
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

// mocked getTippsByuserId
const mockGetTippsByUserId = getTippsByUserId as ReturnType<typeof vi.fn>;

// Test Component
const TestComponent = () => {
  const tippData = useTippData();
  return <div>{tippData ? 'Data Loaded' : 'No Data'}</div>;
};

describe('TippDataProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('checks if no data is displayed, when data is undefined', () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY){
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
        <TippDataProvider>
        <TestComponent />
        </TippDataProvider>
        </ClerkProvider>
      );
    }

    expect(screen.getByText('No Data')).toBeInTheDocument();
    expect(mockGetTippsByUserId).not.toHaveBeenCalled();
  });
});

describe('checkForTipp', () => {
  it('checks correct Finding of tipps', () => {
    const tippData: Tipp[] = [
      { userId: 'user1', matchID: 1, tipp: '3:1', wasAdded: true, createdAt: new Date(), updatedAt: new Date() },
      { userId: 'user2', matchID: 2, tipp: '2:1', wasAdded: true, createdAt: new Date(), updatedAt: new Date() },
    ];
    const matchID = 1;
    const result = checkForTipp(tippData, matchID);
    expect(result).toBe('3:1');
  });

  it('checks if an empty string is returned, if no tipp was found', () => {
    const tippData: Tipp[] = [
      { userId: 'user1', matchID: 1, tipp: '3:1', wasAdded: true, createdAt: new Date(), updatedAt: new Date() },
      { userId: 'user2', matchID: 2, tipp: '2:1', wasAdded: true, createdAt: new Date(), updatedAt: new Date() },
    ];
    const matchID = 3;
    const result = checkForTipp(tippData, matchID);
    expect(result).toBe('');
  });

  it('checks if an empty string is returned, if no tipps were found', () => {
    const tippData = null;
    const matchID = 1;
    const result = checkForTipp(tippData, matchID);
    expect(result).toBe('');
  });

  it('checks if matchID is undefined', () => {
    const tippData: Tipp[] = [
      { userId: 'user1', matchID: 1, tipp: '3:1', wasAdded: true, createdAt: new Date(), updatedAt: new Date() },
      { userId: 'user2', matchID: 2, tipp: '2:1', wasAdded: true, createdAt: new Date(), updatedAt: new Date() },
    ];
    const matchID = undefined;
    const result = checkForTipp(tippData, matchID);
    expect(result).toBe('');
  });
});
