"use client";

import React, { createContext, useEffect, useState } from "react";

const MatchDataContext = createContext<any>(null);

const OPENLIGADB_URL = "https://api.openligadb.de/getmatchdata/em/2024";

export const MatchDataProvider = ({ children }: any) => {
  const [matchData, setMatchData] = useState<any>(null);
  const lastUpdated = new Date();

  useEffect(() => {
    fetch(OPENLIGADB_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        const sortedData: any = [[], [], [], [], [], [], []];

        data.forEach((match: any) => {
            const groupName = match.group.groupName;
            switch(groupName) {
                case "1. Runde Gruppenphase":
                    sortedData[0].push(match);
                    break;
                case "2. Runde Gruppenphase":
                    sortedData[1].push(match);
                    break;
                case "3. Runde Gruppenphase":
                    sortedData[2].push(match);
                    break;
                case "Achtelfinale":
                    sortedData[3].push(match);
                    break;
                case "Viertelfinale":
                    sortedData[4].push(match);
                    break;
                case "Halbfinale":
                    sortedData[5].push(match);
                    break;
                case "Finale":
                    sortedData[6].push(match);
                    break;
                default:
                    console.log("Invalid match data");
            }
          });

        console.log(sortedData);
        setMatchData(sortedData);
      })
      .catch((error) => console.error("Error fetching match data:", error));
  }, []);

  return (
    <MatchDataContext.Provider value={matchData}>
      {children}
    </MatchDataContext.Provider>
  );
};

export default MatchDataContext;
