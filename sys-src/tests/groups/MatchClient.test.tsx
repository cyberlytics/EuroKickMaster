import { render, screen } from "@testing-library/react";
import { ClerkProvider } from "@clerk/nextjs";
import MatchClient from "../../app/groups/MatchClient";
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
describe("MatchClient", () => {
  it("should not render Bet button when match started", () => {
    const match = [
      {
        matchID: 69341,
        team1: "Deutschland",
        team2: "Schottland",
        date: "14.06.2024",
        time: "21:00",
        scoreTeam1: 5,
        scoreTeam2: 1,
      },
    ];
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <MatchClient matches={match} />
        </ClerkProvider>
      );

    const betButton = screen.queryByRole("button", { name: "Bet" });
    expect(betButton).not.toBeInTheDocument();
  });

  it("should render Bet button when match didnt start yet", () => {
    const match = [
      {
        matchID: 12345,
        team1: "Deutschland",
        team2: "Schottland",
        date: "14.06.3024",
        time: "21:00",
      },
    ];
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <MatchClient matches={match} />
        </ClerkProvider>
      );

    const betButton = screen.getByRole("button", { name: "Bet" });

    expect(betButton).toBeInTheDocument();
  });
});
