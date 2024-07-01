import React, { createContext, useEffect, useContext, useState } from "react";
import { getTippsByUserId } from "../server/db/transactions";
import { useUser } from "@clerk/nextjs";


const TippDataContext = createContext<any>(null);

export const TippDataProvider = ({ children }: any) => {
  const { user } = useUser(); 
  const [tippData, setTippData] = useState<any>(null);
  // gets the Tipps for a certain user
  useEffect(() => {
    if (user?.id) {
      getTippsByUserId(user.id)
        .then((data) => {
          setTippData(data); // sets the tippdata in the state
        })
        .catch((error) => console.error("Error fetching tipp data:", error));
    }
  }, [user]);

  // provides the tippdata to the children components
  return (
    <TippDataContext.Provider value={tippData}> 
      {children}
    </TippDataContext.Provider>
  );
};

export const useTippData = () => useContext(TippDataContext);

/**
 * Checks if a tipp is available for a certain matchID
 * @param tippData The tippdata.
 * @param matchID The id of the match.
 * @returns The tipp.
 */
export const checkForTipp = (tippData: any, matchID: number | undefined) => {
  if (!Array.isArray(tippData) || !matchID ) {
    return '';
  }
  for (let i = 0; i < tippData.length; i++) {
    const tipp = tippData[i];
    if (tipp.matchID === matchID) {
      return tipp.tipp;
    }
  }
  return '';
};
