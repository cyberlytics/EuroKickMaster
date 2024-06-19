'use client'
import React, { useContext, useEffect } from "react";
import { MatchDataContext } from "../context/MatchDataContext";
import { Tipp, Player } from "../server/db/interfaces";
import { updatePlayerPoints, updateTippWasAdded, getAllPlayersWithTipps } from "../server/db/transactions";
import { useUser } from "@clerk/clerk-react"; 
import { Console } from "console";

async function fetchPlayersAndTips(): Promise<{ players: Player[], tips: Tipp[] }> {
  try {
      const playersWithTipps = await getAllPlayersWithTipps();

      const tips = playersWithTipps.flatMap(playerWithTipps => playerWithTipps.tipps);
      const players = playersWithTipps.map(playerWithTipps => playerWithTipps.player);

      return { players, tips };
  } catch (error) {
      console.error("Error fetching players and tips:", error);
      throw error; 
  }
}

const useCheckResultsAndUpdatePoints = () => {
  const context = useContext(MatchDataContext);
  const { user } = useUser();

  useEffect(() => {
    const fetchDataAndCheckResults = async () => {
      try {
        if (!context || !context.matchData) {
          return <div>Lade Spiele...</div>;
        }

        if (!user) {
          return <div>Lade User...</div>;
        }

        const { players, tips } = await fetchPlayersAndTips(); 

        for (const tipp of tips) {
          if (!tipp.wasAdded) {
            const matchingMatch = context.matchData.flat().find(match =>
              match.matchID === tipp.matchID && match.matchIsFinished === true
            );  
            if (matchingMatch) {
              const matchResult = `${matchingMatch.matchResults[0].pointsTeam1}:${matchingMatch.matchResults[0].pointsTeam2}`;
              const tippResult = tipp.tipp;

              const player = players.find(p => p.userId === tipp.userId);
              if (player) {
                let updatedPoints = player.points;

                if (matchResult === tippResult) {
                  updatedPoints += 4;
                } else {
                  const matchPointsTeam1 = matchingMatch.matchResults[0].pointsTeam1;
                  const matchPointsTeam2 = matchingMatch.matchResults[0].pointsTeam2;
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

                await updateTippWasAdded(tipp.userId, tipp.matchID);
                await updatePlayerPoints(player.userId, updatedPoints);
              }
            }
          }
        }
      } catch (error) {
        console.error("Error checking results and updating points:", error);
      }
    };

    fetchDataAndCheckResults();
  }, [context, user]);
};

const PointsUpdater = () => {
  useCheckResultsAndUpdatePoints();
  return null; 
};

export default PointsUpdater;
