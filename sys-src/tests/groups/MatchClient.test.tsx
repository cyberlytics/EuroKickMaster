import { render, screen } from "@testing-library/react";
import { ClerkProvider } from "@clerk/clerk-react";
import MatchClient from "../../app/groups/MatchClient";
import dotenv from "dotenv";

dotenv.config();

describe("MatchClient", () => {
  it("should not render Bet button when match started", () => {
    const match = [
      {
        team1: "Deutschland",
        team2: "Schottland",
        date: "14.06.2024",
        time: "21:00",
        matchId: 69341,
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
        team1: "Deutschland",
        team2: "Schottland",
        date: "14.06.3024",
        time: "21:00",
        matchId: 12345,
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
