import React, { createContext, useEffect, useContext, useState } from "react";
import { getTippsByUserId } from "../server/db/transactions";

const TippDataContext = createContext<any>(null);

interface TippDataProviderProps {
  userId: string | undefined;
  children: React.ReactNode;
}


export const TippDataProvider = ({ userId, children }: TippDataProviderProps) => {
  const [tippData, setTippData] = useState<any>(null);
  console.log(userId);
  useEffect(() => {
    if (userId) {
      getTippsByUserId(userId)
        .then((data) => {
          setTippData(data);
        })
        .catch((error) => console.error("Error fetching tipp data:", error));
    }
  }, [userId]);

  return (
    <TippDataContext.Provider value={tippData}>
      {children}
    </TippDataContext.Provider>
  );
};

export const useTippData = () => useContext(TippDataContext);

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
