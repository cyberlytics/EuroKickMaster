'use client'
import React, { useContext, useEffect } from "react";
import { MatchDataContext } from "../context/MatchDataContext";
import { Tipp, Player } from "../server/db/interfaces";
import { updatePlayerPoints, updateTippWasAdded, getAllPlayersWithTipps } from "../server/db/transactions";
import { useUser } from "@clerk/nextjs";

async function fetchPlayersAndTips(): Promise<{ players: Player[], tips: Tipp[] }> {
  try {
      // Abrufen aller Spieler und deren Tipps
      const playersWithTipps = await getAllPlayersWithTipps();
      // Extrahieren aller Tipps aus den abgerufenen Daten
      const tips = playersWithTipps.flatMap(playerWithTipps => playerWithTipps.tipps);
      // Extrahieren aller Spieler aus den abgerufenen Daten
      const players = playersWithTipps.map(playerWithTipps => playerWithTipps.player);
      // Zurückgeben von Spielern und Tipps
      return { players, tips };
  } catch (error) {
      // Fehlerbehandlung und Loggen des Fehlers
      console.error("Error fetching players and tips:", error);
      throw error; 
  }
}

export const useCheckResultsAndUpdatePoints = () => {
  const context = useContext(MatchDataContext);
  const user = useUser();

  useEffect(() => {
    const fetchDataAndCheckResults = async () => {
      try {
        // Überprüfen, ob Kontext- und Benutzerdaten verfügbar sind
        if (!context || !context.matchData) {
          return <div>Lade Spiele...</div>;
        }

        if (!user) {
          return <div>Lade User...</div>;
        }

        // Abrufen der Spieler- und Tippdaten
        const { players, tips } = await fetchPlayersAndTips(); 

        // Verarbeiten der Tipps
        for (const tipp of tips) {
          if (!tipp.wasAdded) {
            // Suchen des entsprechenden Spiels in den Kontextdaten
            const matchingMatch = context.matchData.flat().find(match =>
              match.matchID === tipp.matchID && match.matchIsFinished === true
            );  
            if (matchingMatch) {
              // Berechnen der Ergebnisse
              const matchResult = `${matchingMatch.matchResults[0].pointsTeam1}:${matchingMatch.matchResults[0].pointsTeam2}`;
              const tippResult = tipp.tipp;

              const player = players.find(p => p.userId === tipp.userId);
              if (player) {
                let updatedPoints = player.points;

                // Punkteaktualisierung basierend auf dem Tipp-Ergebnis
                if (matchResult === tippResult) {
                  updatedPoints += 3;
                } else {
                  const matchPointsTeam1 = matchingMatch.matchResults[0].pointsTeam1;
                  const matchPointsTeam2 = matchingMatch.matchResults[0].pointsTeam2;
                  const tippPointsTeam1 = parseInt(tippResult.split(':')[0]);
                  const tippPointsTeam2 = parseInt(tippResult.split(':')[1]);

                  const matchGoalDifference = Math.abs(matchPointsTeam1 - matchPointsTeam2);
                  const tippGoalDifference = Math.abs(tippPointsTeam1 - tippPointsTeam2);

                  if (matchGoalDifference === tippGoalDifference) {
                    updatedPoints += 2;
                  } else {
                    const matchWinner = matchPointsTeam1 > matchPointsTeam2 ? 'Team1' : 'Team2';
                    const tippWinner = tippPointsTeam1 > tippPointsTeam2 ? 'Team1' : 'Team2';

                    if (matchWinner === tippWinner) {
                      updatedPoints += 1;
                    }
                  }
                }

                // Aktualisieren des Tipps und der Spielerpunkte in der Datenbank
                await updateTippWasAdded(tipp.userId, tipp.matchID);
                await updatePlayerPoints(player.userId, updatedPoints);
              }
            }
          }
        }
      } catch (error) {
        // Fehlerbehandlung und Loggen des Fehlers
        console.error("Error checking results and updating points:", error);
      }
    };

    // Ausführen der Funktion beim Laden des Hooks
    fetchDataAndCheckResults();
  }, [context, user]);
};

const PointsUpdater = () => {
  useCheckResultsAndUpdatePoints();
  return null; 
};

export default PointsUpdater;
