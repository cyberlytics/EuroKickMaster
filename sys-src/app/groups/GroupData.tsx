"use client";
import React, { useContext } from "react";
import { MatchDataContext } from "../context/MatchDataContext";
import { Card } from "@mui/material";
import Group from "./Group";

type Match = {
  matchID: number;
  matchDateTime: string;
  timeZoneID: string;
  leagueId: number;
  leagueName: string;
  leagueSeason: number;
  leagueShortcut: string;
  matchDateTimeUTC: string;
  group: {
    groupName: string;
    groupOrderID: number;
    groupID: number;
  };
  team1: {
    teamId: number;
    teamName: string;
    shortName: string;
    teamIconUrl: string;
    teamGroupName: string | null;
  };
  team2: {
    teamId: number;
    teamName: string;
    shortName: string;
    teamIconUrl: string;
    teamGroupName: string | null;
  };
  lastUpdateDateTime: string;
  matchIsFinished: boolean;
  matchResults: Array<{
    resultID: number;
    resultName: string;
    pointsTeam1: number;
    pointsTeam2: number;
    resultOrderID: number;
    resultTypeID: number;
    resultDescription: string;
  }>;
  goals: Array<{
    goalID: number;
    scoreTeam1: number;
    scoreTeam2: number;
    matchMinute: number | null;
    goalGetterID: number;
    goalGetterName: string;
    isPenalty: boolean;
    isOwnGoal: boolean;
    isOvertime: boolean;
    comment: string | null;
  }>;
  location: {
    locationID: number;
    locationCity: string;
    locationStadium: string;
  };
  numberOfViewers: number | null;
  matchday: number;
};
interface GroupMapping {
  [key: string]: string[];
}

type TransformedMatch = {
  team1: string;
  team2: string;
  date: string;
  time: string;
  scoreTeam1?: number;
  scoreTeam2?: number;
  matchId: number;
};

type TransformedData = {
  matchday: number;
  group: string;
  matches: TransformedMatch[];
};
interface TeamStats {
  name: string;
  points: number;
  goalDifference: number;
}
interface GroupData {
  [key: string]: TeamStats[];
}
// Gruppenzuordnung
const groupMapping: GroupMapping = {
  A: ["Deutschland", "Schottland", "Ungarn", "Schweiz"],
  B: ["Spanien", "Kroatien", "Italien", "Albanien"],
  C: ["Slowenien", "Dänemark", "Serbien", "England"],
  D: ["Polen", "Niederlande", "Österreich", "Frankreich"],
  E: ["Belgien", "Slowakei", "Rumänien", "Ukraine"],
  F: ["Türkei", "Georgien", "Portugal", "Tschechien"],
};

// Leeres Gruppen-Match-Objekt
const groupMatches: Record<string, any[]> = {
  A: [],
  B: [],
  C: [],
  D: [],
  E: [],
  F: [],
};
const TestData = () => {
  const context = useContext(MatchDataContext);
  if (!context) {
    return <div>Lade Spiele...</div>;
  }

  const { matchData, checkForUpdate } = context;

  if (!matchData) {
    return <div>Lade Spiele...</div>;
  }

  // check for match update from round of 16 - final
  checkForUpdate(1);
  checkForUpdate(2);
  checkForUpdate(3);

  // Spieltagsdaten aller Gruppen in groupMatches
  transformMatchday(matchData[0], 1);
  transformMatchday(matchData[1], 2);
  transformMatchday(matchData[2], 3);

  const groups: GroupData = {
    A: [
      { name: "Deutschland", points: 0, goalDifference: 0 },
      { name: "Schottland", points: 0, goalDifference: 0 },
      { name: "Ungarn", points: 0, goalDifference: 0 },
      { name: "Schweiz", points: 0, goalDifference: 0 },
    ],
    B: [
      { name: "Spanien", points: 0, goalDifference: 0 },
      { name: "Kroatien", points: 0, goalDifference: 0 },
      { name: "Italien", points: 0, goalDifference: 0 },
      { name: "Albanien", points: 0, goalDifference: 0 },
    ],
    C: [
      { name: "Slowenien", points: 0, goalDifference: 0 },
      { name: "Dänemark", points: 0, goalDifference: 0 },
      { name: "Serbien", points: 0, goalDifference: 0 },
      { name: "England", points: 0, goalDifference: 0 },
    ],
    D: [
      { name: "Polen", points: 0, goalDifference: 0 },
      { name: "Niederlande", points: 0, goalDifference: 0 },
      { name: "Österreich", points: 0, goalDifference: 0 },
      { name: "Frankreich", points: 0, goalDifference: 0 },
    ],
    E: [
      { name: "Belgien", points: 0, goalDifference: 0 },
      { name: "Slowakei", points: 0, goalDifference: 0 },
      { name: "Rumänien", points: 0, goalDifference: 0 },
      { name: "Ukraine", points: 0, goalDifference: 0 },
    ],
    F: [
      { name: "Türkei", points: 0, goalDifference: 0 },
      { name: "Georgien", points: 0, goalDifference: 0 },
      { name: "Protugal", points: 0, goalDifference: 0 },
      { name: "Tschechien", points: 0, goalDifference: 0 },
    ],
  };

  // Daten aller Spiele einer Gruppe nach den Benötigten filtern/ transformieren
  const transformData = (data: Match[]): TransformedData[] => {
    const groupedData: { [key: number]: TransformedData } = {};

    data.forEach((match) => {
      const { matchday, matchDateTime, team1, team2, matchResults } = match;

      const date = new Date(matchDateTime).toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });

      const time = new Date(matchDateTime).toLocaleTimeString("de-DE", {
        hour: "2-digit",
        minute: "2-digit",
      });

      const transformedMatch: TransformedMatch = {
        team1: team1.teamName,
        team2: team2.teamName,
        date,
        time,
        matchId: match.matchID,
      };

      // Adding score if the match has ended and results are available
      if (matchResults.length > 0) {
        const endResult = matchResults.find((result) => result.resultOrderID === 2); // Endergebnis
        if (endResult) {
          transformedMatch.scoreTeam1 = endResult.pointsTeam1;
          transformedMatch.scoreTeam2 = endResult.pointsTeam2;
        }
      }

      if (!groupedData[matchday]) {
        groupedData[matchday] = {
          matchday,
          group: match.group.groupName,
          matches: [],
        };
      }

      groupedData[matchday].matches.push(transformedMatch);
      console.log(groupedData);
    });

    return Object.values(groupedData).sort((a, b) => a.matchday - b.matchday);
  };

  // Aktuelle Tabelle
  Object.keys(groupMatches).map((key: string) => {
    let tmp = transformData(groupMatches[key]);
    tmp.forEach((matchday: TransformedData) => {
      matchday.matches.forEach((match: TransformedMatch) => {
        const team1 = groups[key].find((team) => team.name === match.team1);
        const team2 = groups[key].find((team) => team.name === match.team2);
        if (match.scoreTeam1 === undefined) return;
        if (match.scoreTeam2 === undefined) return;
        if (team1 && team2) {
          const team1Goals = match.scoreTeam1;
          const team2Goals = match.scoreTeam2;
          if (team1Goals > team2Goals) {
            updateTeamStats(team1, team1Goals, team2Goals, 3);
            updateTeamStats(team2, team2Goals, team1Goals, 0);
          } else if (team1Goals < team2Goals) {
            updateTeamStats(team1, team1Goals, team2Goals, 0);
            updateTeamStats(team2, team2Goals, team1Goals, 3);
          } else {
            updateTeamStats(team1, team1Goals, team2Goals, 1);
            updateTeamStats(team2, team2Goals, team1Goals, 1);
          }
        }
      });
    });
  });
  return (
    <>
      {Object.keys(groupMatches).map((key: string) => (
        <Card key={key} className="w-1/2 p-2 mb-4 bg-neutral-100">
          <Group groupName={key} groupTeams={groups[key]} matchdaysGroup={transformData(groupMatches[key])} />
        </Card>
      ))}
    </>
  );
};

// fügt Spieldaten in groupMatches hinzu
function transformMatchday(matchday: any, day: number) {
  matchday.forEach((match: any) => {
    let addedToGroup = false;

    // Check team1's group and add to groupMatches if not already added
    for (const groupName in groupMapping) {
      if (groupMapping[groupName].includes(match.team1.teamName) && !addedToGroup) {
        if (!groupMatches[groupName].some((m: any) => isEqualMatch(m, match))) {
          match.matchday = day;
          groupMatches[groupName].push(match);
          addedToGroup = true;
        }
      }
    }

    // Check team2's group and add to groupMatches if not already added
    for (const groupName in groupMapping) {
      if (groupMapping[groupName].includes(match.team2.teamName) && !addedToGroup) {
        if (!groupMatches[groupName].some((m: any) => isEqualMatch(m, match))) {
          match.matchday = day;
          groupMatches[groupName].push(match);
          addedToGroup = true;
        }
      }
    }
  });
}

// Spiele vergleichen
function isEqualMatch(match1: any, match2: any): boolean {
  return (
    (match1.team1.teamName === match2.team1.teamName && match1.team2.teamName === match2.team2.teamName) ||
    (match1.team1.teamName === match2.team2.teamName && match1.team2.teamName === match2.team1.teamName)
  );
}

// Tabellenstats updaten
function updateTeamStats(teamStats: TeamStats, goalsFor: number, goalsAgainst: number, points: number) {
  teamStats.points += points;
  teamStats.goalDifference += goalsFor - goalsAgainst;
}

export default TestData;
