"use client";
import React, { useState } from "react";
import GroupRanking from "./GroupRanking";
import DefaultButton from "../components/DefaultButton";
import GroupMatchday from "./GroupMatchday";
import { TippDataProvider } from "../context/TippDataContext";

interface GroupProps {
  groupName: string;
  groupTeams: {
    name: string;
    points: number;
    goalDifference: number;
  }[];
  matchdaysGroup: {
    matchday: number;
    matches: (
      | {
          matchID: number;
          team1: string;
          team2: string;
          date: string;
          time: string;
          score?: {
            team1: number;
            team2: number;
          };
        }
      | {
          matchID: number;
          team1: string;
          team2: string;
          date: string;
          time: string;
          scoreTeam1?: number;
          scoreTeam2?: number;
        }
    )[];
  }[];
}

/**
 * Group component to display group information including ranking and matchdays.
 * @param groupName - The name of the group e.g. 'A'.
 * @param groupTeams - All teams of the group with their points and goal difference for the ranking.
 * @param matchdaysGroup - All matchdays of the group.
 * @returns JSX for Group.
 */
const Group = ({ groupName, groupTeams, matchdaysGroup }: GroupProps) => {
  /**
   * Toggles the visibility of the matchday details.
   */
  const handleShowDetails = () => {
    if (matchdayvisible) {
      setButtonText("Mehr Anzeigen");
      setMatchdayVisibility(false);
    } else {
      setButtonText("Weniger Anzeigen");
      setMatchdayVisibility(true);
    }
  };
  const [matchdayvisible, setMatchdayVisibility] = useState(false);
  const [buttonText, setButtonText] = useState("Mehr Anzeigen");
  return (
    <TippDataProvider>
      <GroupRanking groupName={"Gruppe " + groupName} teams={groupTeams} />
      <DefaultButton text={buttonText} onClick={handleShowDetails}></DefaultButton>
      {matchdayvisible &&
        matchdaysGroup.map((matchday, index) => (
          <div key={index} className="">
            <GroupMatchday key={index} {...matchday} />
          </div>
        ))}
    </TippDataProvider>
  );
};

export default Group;
