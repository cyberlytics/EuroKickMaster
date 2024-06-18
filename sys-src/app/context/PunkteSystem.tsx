import React, { useContext, useEffect, useState } from "react";
import { MatchDataContext } from "./MatchDataContext";
import {Tipp, Player} from "../server/db/interfaces"
import {getAllPlayers,getTippsByUserId,updatePlayerPoints} from "../server/db/transactions"
import { useUser } from "@clerk/clerk-react"; 

async function fetchPlayersAndTips(): Promise<{ players: Player[], tips: Tipp[] }> {
    const { user } = useUser(); 

  try {
    if (!user || !user.id) {
      throw new Error("User not authenticated or user ID not found.");
    }

    const players = await getAllPlayers();
    const tips = await getTippsByUserId(user.id);
    return { players, tips };
  } catch (error) {
    console.error("Error fetching players and tips:", error);
    throw error; 
  }
}
  
const checkResultsAndUpdatePoints = async () => {
    const context = useContext(MatchDataContext);
    if (!context || !context.matchData) {
      console.error("Match data is not available.");
      return;
    }
  
    const { matchData } = context;
  
    try {
      const { players, tips } = await fetchPlayersAndTips();
  
      players.forEach(async (player) => { 
        let updatedPoints = player.points; 
  
        tips.forEach((tipp) => { 
          const matchingMatch = matchData.flat().find(match =>
            match.matchID === tipp.matchID && match.matchIsFinished === true
          );
  
          if (matchingMatch) {
            const matchResult = `${matchingMatch.MatchResults[0].PointsTeam1}:${matchingMatch.MatchResults[0].PointsTeam2}`;
            const tippResult = tipp.tipp;
  
            if (matchResult === tippResult) {
              updatedPoints += 4; 
            } else {
              const matchPointsTeam1 = matchingMatch.MatchResults[0].PointsTeam1;
              const matchPointsTeam2 = matchingMatch.MatchResults[0].PointsTeam2;
              const tippPointsTeam1 = parseInt(tippResult.split(':')[0]);
              const tippPointsTeam2 = parseInt(tippResult.split(':')[1]);
  
              const matchGoalDifference = Math.abs(matchPointsTeam1 - matchPointsTeam2);
              const tippGoalDifference = Math.abs(tippPointsTeam1 - tippPointsTeam2);
  
              if (matchGoalDifference === tippGoalDifference) {
                updatedPoints += 3; 
              } else {
                const matchWinner = matchPointsTeam1 > matchPointsTeam2 ? 'Team1' : 'Team2';
                const tippWinner = tippPointsTeam1 > tippPointsTeam2 ? 'Team1' : 'Team2';
  
                if (matchWinner === tippWinner) {
                  updatedPoints += 2; 
                }
              }
            }
          }
        });
        await updatePlayerPoints(player.userId, updatedPoints);
      });
  
    } catch (error) {
      console.error("Error checking results and updating points:", error);
    }
  };
  
  export default checkResultsAndUpdatePoints;
