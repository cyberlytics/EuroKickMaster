"use client";
import { Card } from "@mui/material";
import React, { useState } from "react";
import GroupRanking from "./GroupRanking";
import DefaultButton from "../components/DefaultButton";
import GroupMatchday from "./GroupMatchday";
import { TippDataProvider } from "../context/TippDataContext";
import { getUser } from "../server/checkUser";

interface Props {
  groupName: string;
  groupTeams: {
    name: string;
    points: number;
    goalDifference: number;
  }[];
  matchdaysGroup: {
    matchday: number;
    group: string;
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
      | { matchID: number;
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

const Group = ({ groupName, groupTeams, matchdaysGroup }: Props) => {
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
  const user = getUser();
  return (
    <TippDataProvider userId={user?.userId}>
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
