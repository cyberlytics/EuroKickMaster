import { render, screen } from "@testing-library/react";
import { ClerkProvider } from "@clerk/nextjs";
import dotenv from "dotenv";
import KOMatch from "../../app/kotree/KOMatch";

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

describe("KO Match", () => {
  it("should render the BetButton with isDisabled prop when match started", () => {
    const match = {
      matchID: 69341,
      homeTeam: "Deutschland",
      awayTeam: "Schottland",
      date: new Date("2024-06-14T21:00:00"),
    };

    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      render(
        <ClerkProvider
          publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
        >
          <KOMatch
            matchID={match.matchID}
            homeTeam={match.homeTeam}
            awayTeam={match.awayTeam}
            date={match.date}
          />
        </ClerkProvider>
      );

    const betButton = screen.queryByRole("button", { name: "Bet" });
    expect(betButton).toBeInTheDocument();
    expect(betButton).toBeDisabled();
  });

  it("should render the BetButton with isDisabled prop = false when match has not started", () => {
    const match = {
      matchID: 69341,
      homeTeam: "Deutschland",
      awayTeam: "Schottland",
      date: new Date("2999-06-14T21:00:00"),
    };
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      render(
        <ClerkProvider
          publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
        >
          <KOMatch
            matchID={match.matchID}
            homeTeam={match.homeTeam}
            awayTeam={match.awayTeam}
            date={match.date}
          />
        </ClerkProvider>
      );

      const betButton = screen.queryByRole("button", { name: "Bet" });
      expect(betButton).toBeInTheDocument();
      expect(betButton).not.toBeDisabled();
  });
});
