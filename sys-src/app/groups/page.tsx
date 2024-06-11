import React from "react";
import { Card, Typography } from "@mui/material";
import Group from "./Group";

const GroupStage = () => {
  return (
    <>
      <Typography variant="h4">Group Stage</Typography>
      <div className="flex flex-col items-center justify-center">
        <Card className="w-1/2 p-2 mb-4 bg-neutral-100">
          <Group groupName="Gruppe A" groupTeams={groupATeams} matchdaysGroup={matchdaysGroupA}></Group>
        </Card>
        <Card className="w-1/2 p-2 mb-4 bg-neutral-100">
          <Group groupName="Gruppe B" groupTeams={groupBTeams} matchdaysGroup={matchdaysGroupB}></Group>
        </Card>
        <Card className="w-1/2 p-2 mb-4 bg-neutral-100">
          <Group groupName="Gruppe C" groupTeams={groupCTeams} matchdaysGroup={matchdaysGroupC}></Group>
        </Card>
        <Card className="w-1/2 p-2 mb-4 bg-neutral-100">
          <Group groupName="Gruppe D" groupTeams={groupDTeams} matchdaysGroup={matchdaysGroupD}></Group>
        </Card>
        <Card className="w-1/2 p-2 mb-4 bg-neutral-100">
          <Group groupName="Gruppe E" groupTeams={groupETeams} matchdaysGroup={matchdaysGroupE}></Group>
        </Card>
        <Card className="w-1/2 p-2 mb-4 bg-neutral-100">
          <Group groupName="Gruppe F" groupTeams={groupFTeams} matchdaysGroup={matchdaysGroupF}></Group>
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
const groupBTeams = [
  { name: "Spanien", points: 0, goalDifference: 0 },
  { name: "Kroatien", points: 0, goalDifference: 0 },
  { name: "Italien", points: 0, goalDifference: 0 },
  { name: "Albanien", points: 0, goalDifference: 0 },
];
const groupCTeams = [
  { name: "Slowenien", points: 0, goalDifference: 0 },
  { name: "Dänemark", points: 0, goalDifference: 0 },
  { name: "Serbien", points: 0, goalDifference: 0 },
  { name: "England", points: 0, goalDifference: 0 },
];

const groupDTeams = [
  { name: "Polen", points: 0, goalDifference: 0 },
  { name: "Niederlande", points: 0, goalDifference: 0 },
  { name: "Österreich", points: 0, goalDifference: 0 },
  { name: "Frankreich", points: 0, goalDifference: 0 },
];

const groupETeams = [
  { name: "Belgien", points: 0, goalDifference: 0 },
  { name: "Slowakei", points: 0, goalDifference: 0 },
  { name: "Rumänien", points: 0, goalDifference: 0 },
  { name: "Ukraine", points: 0, goalDifference: 0 },
];

const groupFTeams = [
  { name: "Türkei", points: 0, goalDifference: 0 },
  { name: "Georgien", points: 0, goalDifference: 0 },
  { name: "Protugal", points: 0, goalDifference: 0 },
  { name: "Tschechien", points: 0, goalDifference: 0 },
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
];
const matchdaysGroupC = [
  {
    matchday: 1,
    group: "C",
    matches: [
      { team1: "Slowenien", team2: "Dänemark", date: "16.06.2024", time: "18:00" },
      { team1: "Serbien", team2: "England", date: "16.06.2024", time: "21:00" },
    ],
  },
  {
    matchday: 2,
    group: "C",
    matches: [
      { team1: "Slowenien", team2: "Serbien", date: "20.06.2024", time: "15:00" },
      { team1: "Dänemark", team2: "England", date: "20.06.2024", time: "18:00" },
    ],
  },
  {
    matchday: 3,
    group: "C",
    matches: [
      { team1: "Dänemark", team2: "Serbien", date: "25.06.2024", time: "21:00" },
      { team1: "England", team2: "Slowenien ", date: "25.06.2024", time: "21:00" },
    ],
  },
];

const matchdaysGroupD = [
  {
    matchday: 1,
    group: "D",
    matches: [
      { team1: "Polen", team2: "Niederlande", date: "16.06.2024", time: "15:00" },
      { team1: "Österreich", team2: "Frankreich", date: "17.06.2024", time: "21:00" },
    ],
  },
  {
    matchday: 2,
    group: "D",
    matches: [
      { team1: "Polen", team2: "Österreich", date: "21.06.2024", time: "18:00" },
      { team1: "Niederlande", team2: "Frankreich", date: "21.06.2024", time: "21:00" },
    ],
  },
  {
    matchday: 3,
    group: "D",
    matches: [
      { team1: "Frankreich", team2: "Polen", date: "25.06.2024", time: "18:00" },
      { team1: "Niederlande", team2: "Österreich", date: "25.06.2024", time: "18:00" },
    ],
  },
];
const matchdaysGroupE = [
  {
    matchday: 1,
    group: "E",
    matches: [
      { team1: "Rumänien", team2: "Ukraine", date: "17.06.2024", time: "15:00" },
      { team1: "Belgien", team2: "Slowakei", date: "17.06.2024", time: "18:00" },
    ],
  },
  {
    matchday: 2,
    group: "E",
    matches: [
      { team1: "Slowakei", team2: "Ukraine", date: "21.06.2024", time: "15:00" },
      { team1: "Belgien", team2: "Rumänien", date: "22.06.2024", time: "21:00" },
    ],
  },
  {
    matchday: 3,
    group: "E",
    matches: [
      { team1: "Slowakei", team2: "Rumänien", date: "26.06.2024", time: "18:00" },
      { team1: "Ukraine", team2: "Belgien", date: "26.06.2024", time: "18:00" },
    ],
  },
];

const matchdaysGroupF = [
  {
    matchday: 1,
    group: "F",
    matches: [
      { team1: "Türkei", team2: "Georgien", date: "18.06.2024", time: "18:00" },
      { team1: "Portugal", team2: "Tschechien", date: "18.06.2024", time: "21:00" },
    ],
  },
  {
    matchday: 2,
    group: "F",
    matches: [
      { team1: "Georgien", team2: "Tschechien", date: "22.06.2024", time: "15:00" },
      { team1: "Türkei", team2: "Portugal", date: "22.06.2024", time: "18:00" },
    ],
  },
  {
    matchday: 3,
    group: "F",
    matches: [
      { team1: "Georgien", team2: "Portugal", date: "26.06.2024", time: "21:00" },
      { team1: "Tschechien", team2: "Türkei", date: "26.06.2024", time: "21:00" },
    ],
  },
];

export default GroupStage;
