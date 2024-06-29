let singleMockMatch = {
  matchID: 1,
  matchDateTime: "2023-06-20T15:00:00Z",
  timeZoneID: "1",
  leagueId: 1,
  leagueName: "League 1",
  leagueSeason: 2023,
  leagueShortcut: "L1",
  matchDateTimeUTC: "2023-06-20T15:00:00Z",
  group: {
    groupName: "A",
    groupOrderID: 1,
    groupID: 1,
  },
  team1: {
    teamId: 1,
    teamName: "Deutschland",
    shortName: "GER",
    teamIconUrl: "",
    teamGroupName: null,
  },
  team2: {
    teamId: 2,
    teamName: "Schottland",
    shortName: "SCO",
    teamIconUrl: "",
    teamGroupName: null,
  },
  lastUpdateDateTime: "2023-06-20T15:00:00Z",
  matchIsFinished: false,
  matchResults: [],
  goals: [],
  location: {
    locationID: 1,
    locationCity: "City",
    locationStadium: "Stadium",
  },
  numberOfViewers: null,
  matchday: 1,
};

let currentMatchId = 1;

const mockKOMatchData: any = [
  [], // group stage match 1 does not matter in ko tree
  [], // group stage match 2 does not matter in ko tree
  [], // group stage match 3 does not matter in ko tree
  [],
  [],
  [],
  [],
];

// add achtelfinals
for (let i = 0; i < 8; i++) {
  mockKOMatchData[3].push(singleMockMatch);
  mockKOMatchData[3][i].matchID = currentMatchId;
  currentMatchId++;
}

// add viertlfinals
for (let i = 0; i < 4; i++) {
  mockKOMatchData[4].push(singleMockMatch);
  mockKOMatchData[4][i].matchID = currentMatchId;
  currentMatchId++;
}

// add halbfinals
for (let i = 0; i < 2; i++) {
  mockKOMatchData[5].push(singleMockMatch);
  mockKOMatchData[5][i].matchID = currentMatchId;
  currentMatchId++;
}

// add final
mockKOMatchData[6].push(singleMockMatch);
mockKOMatchData[6][0].matchID = currentMatchId;
currentMatchId++;

export default mockKOMatchData;
