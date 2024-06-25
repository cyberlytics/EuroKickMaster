import { render, screen } from "@testing-library/react";
import { ClerkProvider } from "@clerk/nextjs";
import Group from "../../app/groups/Group";
import dotenv from "dotenv";
import userEvent from "@testing-library/user-event";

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

describe("Group", () => {
  it("should display a ranking of a group", () => {
    const groupName = "A";
    const groupTeams = [
      {
        name: "Deutschland",
        points: 6,
        goalDifference: 6,
      },
      {
        name: "Schweiz",
        points: 4,
        goalDifference: 2,
      },
      {
        name: "Schottland",
        points: 1,
        goalDifference: -4,
      },
      {
        name: "Ungarn",
        points: 0,
        goalDifference: -4,
      },
    ];
    const matchdaysGroup = [
      {
        matchday: 1,
        matches: [
          {
            matchID: 69341,
            team1: "Deutschland",
            team2: "Schottland",
            date: "14.06.2024",
            time: "21:00",
            scoreTeam1: 5,
            scoreTeam2: 1,
          },
          {
            matchID: 69342,
            team1: "Ungarn",
            team2: "Schweiz",
            date: "15.06.2024",
            time: "15:00",
            scoreTeam1: 1,
            scoreTeam2: 3,
          },
        ],
      },
      {
        matchday: 2,
        matches: [
          {
            matchID: 69354,
            team1: "Deutschland",
            team2: "Ungarn",
            date: "19.06.2024",
            time: "18:00",
            scoreTeam1: 2,
            scoreTeam2: 0,
          },
          {
            matchID: 69355,
            team1: "Schottland",
            team2: "Schweiz",
            date: "19.06.2024",
            time: "21:00",
            scoreTeam1: 1,
            scoreTeam2: 1,
          },
        ],
      },
      {
        matchday: 3,
        matches: [
          { matchID: 69365, team1: "Schweiz", team2: "Deutschland", date: "23.06.2024", time: "21:00" },
          { matchID: 69366, team1: "Schottland", team2: "Ungarn", date: "23.06.2024", time: "21:00" },
        ],
      },
    ];

    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <Group groupName={groupName} groupTeams={groupTeams} matchdaysGroup={matchdaysGroup} />
        </ClerkProvider>
      );
    }

    const heading = screen.getByRole("heading");

    expect(heading).toHaveTextContent(/gruppe a/i);
    expect(screen.getByText("Platzierung")).toBeInTheDocument();
    expect(screen.getByText("Mannschaft")).toBeInTheDocument();
    expect(screen.getByText("Punkte")).toBeInTheDocument();
    expect(screen.getByText("Tordifferenz")).toBeInTheDocument();
    groupTeams.forEach((row) => {
      expect(screen.getByText(row.name)).toBeInTheDocument();
    });
  });

  it("it should show the group games when you click on Mehr Anzeigen", async () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <Group groupName={groupName} groupTeams={groupTeams} matchdaysGroup={matchdaysGroup} />
        </ClerkProvider>
      );
    const user = userEvent.setup();

    const mehrAnzeigen = screen.getByRole("button", { name: /mehr anzeigen/i });
    await user.click(mehrAnzeigen);
    const wenigerAnzeigen = screen.getByRole("button", { name: /weniger anzeigen/i });

    expect(screen.getAllByText(/spieltag/i)).toHaveLength(3);
    expect(wenigerAnzeigen).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /mehr anzeigen/i })).not.toBeInTheDocument();
  });

  it("it should show the group games when you click on Mehr Anzeigen", async () => {
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <Group groupName={groupName} groupTeams={groupTeams} matchdaysGroup={matchdaysGroup} />
        </ClerkProvider>
      );
    const user = userEvent.setup();
    const mehrAnzeigen = screen.getByRole("button", { name: /mehr anzeigen/i });
    await user.click(mehrAnzeigen);
    const wenigerAnzeigen = screen.getByRole("button", { name: /weniger anzeigen/i });
    await user.click(wenigerAnzeigen);

    expect(screen.queryByText(/spieltag/i)).not.toBeInTheDocument();
    expect(mehrAnzeigen).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /weniger anzeigen/i })).not.toBeInTheDocument();
  });
});
