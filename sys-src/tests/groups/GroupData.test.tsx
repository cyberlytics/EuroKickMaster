import { render, screen, waitFor } from "@testing-library/react";
import GroupData from "../../app/groups/GroupData";
import { MatchDataContext } from "../../app/context/MatchDataContext";
import { ClerkProvider } from "@clerk/nextjs";
import dotenv from "dotenv";

dotenv.config();
vi.mock("next/navigation", async () => {
  const actual = await vi.importActual("next/navigation");
  return {
    ...actual,
    useRouter: vi.fn(() => ({
      push: vi.fn(),
      replace: vi.fn(),
    })),
    useSearchParams: vi.fn(() => ({})),
    usePathname: vi.fn(),
  };
});

const mockMatchData = [
  [
    {
      matchID: 1,
      matchDateTime: "2023-06-20T15:00:00Z",
      timeZoneID: "1",
      leagueId: 1,
      leagueName: "League 1",
      leagueSeason: 2023,
      leagueShortcut: "L1",
      matchDateTimeUTC: "2023-06-20T15:00:00Z",
      group: {
        groupName: "A",
        groupOrderID: 1,
        groupID: 1,
      },
      team1: {
        teamId: 1,
        teamName: "Deutschland",
        shortName: "GER",
        teamIconUrl: "",
        teamGroupName: null,
      },
      team2: {
        teamId: 2,
        teamName: "Schottland",
        shortName: "SCO",
        teamIconUrl: "",
        teamGroupName: null,
      },
      lastUpdateDateTime: "2023-06-20T15:00:00Z",
      matchIsFinished: false,
      matchResults: [],
      goals: [],
      location: {
        locationID: 1,
        locationCity: "City",
        locationStadium: "Stadium",
      },
      numberOfViewers: null,
      matchday: 1,
    },
  ],
  [], // Round 2
  [], // Round 3
];

describe("GroupData", () => {
  it("renders loading state when match data is not available", () => {
    const mockContextValue = {
      matchData: null,
      checkForUpdate: vi.fn(),
    };

    render(
      <MatchDataContext.Provider value={mockContextValue}>
        <GroupData />
      </MatchDataContext.Provider>
    );

    const loading = screen.getByText(/lade spiele/i);

    expect(loading).toBeInTheDocument();
  });
  it("should not show Lade Spiele when data is loaded", async () => {
    const contextValue = {
      matchData: mockMatchData,
      checkForUpdate: vi.fn(),
    };

    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <MatchDataContext.Provider value={contextValue}>
            <GroupData />
          </MatchDataContext.Provider>
        </ClerkProvider>
      );

    await waitFor(() => {
      expect(screen.queryByText("Lade Spiele...")).not.toBeInTheDocument();
    });
  });
});
