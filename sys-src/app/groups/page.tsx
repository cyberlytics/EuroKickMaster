"use client";
import React, { useState } from "react";
import GroupRanking from "./GroupRanking";
import GroupMatchday from "./GroupMatchday";
import { Card, Typography } from "@mui/material";
import DefaultButton from "../components/DefaultButton";

const GroupStage = () => {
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
    <>
      <Typography variant="h4">Group Stage</Typography>
      <div className="flex flex-col items-center justify-center">
        <Card className="w-1/2 p-2">
          <div className="">
            <GroupRanking groupName="Gruppe A" teams={groupATeams} />
          </div>
          <DefaultButton text={buttonText} onClick={handleShowDetails}></DefaultButton>
          {matchdayvisible &&
            matchdaysGroupA.map((matchday, index) => (
              <div key={index} className="">
                <GroupMatchday key={index} {...matchday} />
              </div>
            ))}
        </Card>
      </div>
    </>
  );
};

const groupATeams = [
  { name: "Deutschland", points: 0, goalDifference: 0 },
  { name: "Schottland", points: 0, goalDifference: 0 },
  { name: "Ungarn", points: 0, goalDifference: 0 },
  { name: "Schweiz", points: 0, goalDifference: 0 },
];

const matchdaysGroupA = [
  {
    matchday: 1,
    group: "A",
    matches: [
      { team1: "Deutschland", team2: "Schottland", date: "14.06.2024", time: "21:00", score: "2 : 1" },
      { team1: "Ungarn", team2: "Schweiz", date: "15.06.2024", time: "15:00" },
    ],
  },
  {
    matchday: 2,
    group: "A",
    matches: [
      { team1: "Deutschland", team2: "Ungarn", date: "19.06.2024", time: "18:00" },
      { team1: "Schottland", team2: "Schweiz", date: "19.06.2024", time: "21:00" },
    ],
  },
  {
    matchday: 3,
    group: "A",
    matches: [
      { team1: "Schweiz", team2: "Deutschland", date: "23.06.2024", time: "21:00" },
      { team1: "Schottland", team2: "Ungarn", date: "23.06.2024", time: "21:00" },
    ],
  },
  // Weitere Spieltage können hier hinzugefügt werden
];
const matchdaysGroupB = [
  {
    matchday: 1,
    group: "B",
    matches: [
      { team1: "Spanien", team2: "Kroatien", date: "15.06.2024", time: "18:00" },
      { team1: "Italien", team2: "Albanien", date: "15.06.2024", time: "21:00" },
    ],
  },
  {
    matchday: 2,
    group: "B",
    matches: [
      { team1: "Kroatien", team2: "Albanien", date: "19.06.2024", time: "15:00" },
      { team1: "Spanien", team2: "Italien", date: "20.06.2024", time: "21:00" },
    ],
  },
  {
    matchday: 3,
    group: "B",
    matches: [
      { team1: "Albanien", team2: "Spanien", date: "24.06.2024", time: "21:00" },
      { team1: "Kroatien", team2: "Italien", date: "24.06.2024", time: "21:00" },
    ],
  },
  // Weitere Spieltage können hier hinzugefügt werden
];

export default GroupStage;
