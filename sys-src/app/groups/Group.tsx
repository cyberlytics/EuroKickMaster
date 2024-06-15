"use client";
import { Card } from "@mui/material";
import React, { useState } from "react";
import GroupRanking from "./GroupRanking";
import DefaultButton from "../components/DefaultButton";
import GroupMatchday from "./GroupMatchday";
import { TippDataProvider } from "../context/TippDataContext";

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
          team1: string;
          team2: string;
          date: string;
          time: string;
          score: string;
        }
      | {
          team1: string;
          team2: string;
          date: string;
          time: string;
          score?: undefined;
        }
    )[];
  }[];
}

const Group = ({ groupName, groupTeams, matchdaysGroup }: Props) => {
  const handleShowDetails = () => {
    if (matchdayvisible) {
      setButtonText("Show Details");
      setMatchdayVisibility(false);
    } else {
      setButtonText("Show Less");
      setMatchdayVisibility(true);
    }
  };
  const [matchdayvisible, setMatchdayVisibility] = useState(false);
  const [buttonText, setButtonText] = useState("Show Details");
  return (
    <><TippDataProvider>
      <GroupRanking groupName={groupName} teams={groupTeams} />
      <DefaultButton text={buttonText} onClick={handleShowDetails}></DefaultButton>
      {matchdayvisible &&
        matchdaysGroup.map((matchday, index) => (
          <div key={index} className="">
            <GroupMatchday key={index} {...matchday} />
          </div>
        ))}
      </TippDataProvider>
    </>
  );
};

export default Group;
