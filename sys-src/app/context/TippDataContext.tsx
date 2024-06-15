import React, { createContext, useEffect, useState, useContext } from "react";
import { getTippsByUserId } from "../server/db/transactions";
import { useUser } from "@clerk/clerk-react";

const TippDataContext = createContext<any>(null);

export const TippDataProvider = ({ children }: any) => {
  const { user } = useUser(); 
  const [tippData, setTippData] = useState<any>(null);

  useEffect(() => {
    if (user?.id) {
      getTippsByUserId(user.id)
        .then((data) => {
          setTippData(data);
        })
        .catch((error) => console.error("Error fetching tipp data:", error));
    }
  }, [user]);

  return (
    <TippDataContext.Provider value={tippData}>
      {children}
    </TippDataContext.Provider>
  );
};

export const useTippData = () => useContext(TippDataContext);

export const checkForTipp = (tippData: any, teamOne: string | undefined, teamTwo: string | undefined) => {
  if (!Array.isArray(tippData) || !teamOne || !teamTwo) {
    return '';
  }
  for (let i = 0; i < tippData.length; i++) {
    const tipp = tippData[i];
    if (tipp.teamOne === teamOne && tipp.teamTwo === teamTwo) {
      return tipp.tipp;
    }
  }
  return '';
};
