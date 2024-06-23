import React from "react";
import { render, screen } from "@testing-library/react";
import { ClerkProvider } from "@clerk/clerk-react";
import Group from "../../app/groups/Group";
import dotenv from "dotenv";

dotenv.config();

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
            team1: "Deutschland",
            team2: "Schottland",
            date: "14.06.2024",
            time: "21:00",
            matchId: 69341,
            scoreTeam1: 5,
            scoreTeam2: 1,
          },
          {
            team1: "Ungarn",
            team2: "Schweiz",
            date: "15.06.2024",
            time: "15:00",
            matchId: 69342,
            scoreTeam1: 1,
            scoreTeam2: 3,
          },
        ],
      },
      {
        matchday: 2,
        matches: [
          {
            team1: "Deutschland",
            team2: "Ungarn",
            date: "19.06.2024",
            time: "18:00",
            matchId: 69354,
            scoreTeam1: 2,
            scoreTeam2: 0,
          },
          {
            team1: "Schottland",
            team2: "Schweiz",
            date: "19.06.2024",
            time: "21:00",
            matchId: 69355,
            scoreTeam1: 1,
            scoreTeam2: 1,
          },
        ],
      },
      {
        matchday: 3,
        matches: [
          {
            team1: "Schweiz",
            team2: "Deutschland",
            date: "23.06.2024",
            time: "21:00",
            matchId: 69365,
          },
          {
            team1: "Schottland",
            team2: "Ungarn",
            date: "23.06.2024",
            time: "21:00",
            matchId: 69366,
          },
        ],
      },
    ];
    if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      render(
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
          <Group groupName={groupName} groupTeams={groupTeams} matchdaysGroup={matchdaysGroup} />
        </ClerkProvider>
      );

    const heading = screen.getByRole("heading");
    const table = screen.getByRole("table");

    expect(heading).toHaveTextContent(/gruppe a/i);
  });
});
