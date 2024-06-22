"use server";
import { AnyARecord } from 'dns';
import { Player, Tipp } from './interfaces';
import { PlayerTable, TippTable, db } from './schema';
import { and, eq } from 'drizzle-orm';



export async function getAllPlayers(): Promise<Player[]> {
  try {
    const result = await db.select().from(PlayerTable);
    return result;
  } catch (error) {
    console.error("Error fetching all players:", error);
    throw new Error("Failed to fetch players from database");
  }
}
/*
export async function getAllPlayers(): Promise<Player[]> {
  const result = await db.select().from(PlayerTable);
  return result;
}*/

export async function getTippsByUserId(id: string): Promise<Tipp[]> {
  const result = await db.select().from(TippTable).where(eq(TippTable.userId, id));
  return result;
}

export async function getPlayerByUserId(id: string): Promise<Player> {
  const result = await db.select().from(PlayerTable).where(eq(PlayerTable.userId, id));
  console.log(id,result, 'HIA');
  return result[0];
}

export async function insertPlayer(player: Player): Promise<void> {
  try {
    await db.insert(PlayerTable).values(player);
  } catch (error: any) {
    if (error.code === '23505' && error.constraint === 'unique_idx') {
      console.error('Email already exists:', player.email);
    } else {
      throw error; 
    }
  }
}


export async function deletePlayer(player: Player): Promise<void> {
  await db.delete(PlayerTable).where(
    eq(PlayerTable.userId, player.userId),
  );
}


export async function insertOrUpdateTipp(tipp: Tipp): Promise<void> {
    const existingTipp = await db.select().from(TippTable)
      .where(and(
        eq(TippTable.userId, tipp.userId),
        eq(TippTable.matchID, tipp.matchID))
      );
  if (existingTipp.length > 0) {
    await db.update(TippTable).set({tipp:tipp.tipp, updatedAt: new Date()}).where(and(
        eq(TippTable.userId, tipp.userId),
        eq(TippTable.matchID, tipp.matchID))
      );
  } else {
    await db.insert(TippTable).values(tipp);
  }
}

export async function updatePlayerPoints(playerId: string, newPoints: number): Promise<void> {
  try {
    await db.update(PlayerTable).set({ points: newPoints }).where(eq(PlayerTable.userId, playerId));
  } catch (error) {
    console.error("Error updating player points:", error);
    throw error;
  }
}

export async function updateTippWasAdded(userId: string, matchID: number): Promise<void> {
  try {
    await db.update(TippTable)
      .set({ wasAdded: true })
      .where(and(eq(TippTable.userId, userId), eq(TippTable.matchID, matchID)));
  } catch (error) {
    console.error("Error updating tipp wasAdded:", error);
    throw error;
  }
}

export async function getAllPlayersWithTipps(): Promise<{ player: Player, tipps: Tipp[] }[]> {
  try {
      const allPlayers: Player[] = await getAllPlayers();
      const playersWithTipps: { player: Player, tipps: Tipp[] }[] = [];

      for (const player of allPlayers) {
          const tipps: Tipp[] = await getTippsByUserId(player.userId);
          playersWithTipps.push({ player, tipps });
      }

      return playersWithTipps;
  } catch (error) {
      console.error('Fehler beim Abrufen der Spieler und Tipps:', error);
      throw error; 
  }
}