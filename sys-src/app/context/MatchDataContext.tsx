"use client";

import React, { createContext, ReactNode, useEffect, useState } from "react";

export interface MatchDataContextProps {
  matchData: any[] | null;
  checkForUpdate: (matchday: number) => void;
}

const MatchDataContext = createContext<MatchDataContextProps | null>(null);

const OPENLIGADB_EM_URL = "https://api.openligadb.de/getmatchdata/em/2024";
const OPENLIGADB_LASTCHANGED_URL =
  "https://api.openligadb.de/getlastchangedate/em/2024";

export const MatchDataProvider = ({ children }: { children: ReactNode }) => {
  const [matchData, setMatchData] = useState<any[] | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    fetchData();
    setLastUpdated(new Date());
  }, []);

  const checkForUpdate = (matchday: number) => {
    fetch(`${OPENLIGADB_LASTCHANGED_URL}/${matchday}`)
      .then((response) => response.json())
      .then((data) => {
        const lastChanged = new Date(data);
        if (!lastUpdated || lastChanged > lastUpdated) {
          setLastUpdated(lastChanged);
          fetchData();
        }
      })
      .catch((error) => console.error("Error checking for updates:", error));
  };

  const fetchData = () => {
    fetch(OPENLIGADB_EM_URL)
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
          switch (groupName) {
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
        setMatchData(sortedData);
      })
      .catch((error) => console.error("Error fetching match data:", error));
  };

  return (
    <MatchDataContext.Provider value={{ matchData, checkForUpdate }}>
      {children}
    </MatchDataContext.Provider>
  );
};

export { MatchDataContext };
