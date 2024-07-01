"use server";
import { AnyARecord } from 'dns';
import { Player, Tipp } from './interfaces';
import { PlayerTable, TippTable, db } from './schema';
import { and, eq } from 'drizzle-orm';


/**
 * Returns all Players in the databse.
 * @returns The list of players.
 */
export async function getAllPlayers(): Promise<Player[]> {
  try {
    const result = await db.select().from(PlayerTable);
    return result;
  } catch (error) {
    console.error("Error fetching all players:", error);
    throw new Error("Failed to fetch players from database");
  }
}

/**
 * Returns all tipps from a certain user.
 * @param id The id of the user.
 * @returns The tipps of that user.
 */
export async function getTippsByUserId(id: string): Promise<Tipp[]> {
  const result = await db.select().from(TippTable).where(eq(TippTable.userId, id));
  return result;
}

/**
 * Returns a certain Player from the database 
 * @param id The id of the user.
 * @returns The user.
 */
export async function getPlayerByUserId(id: string): Promise<Player> {
  const result = await db.select().from(PlayerTable).where(eq(PlayerTable.userId, id));
  return result[0];
}

/**
 * Inserts a new player into the database.
 * @param player The new player.
 */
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

/**
 * Deletes a player from the database.
 * @param player The player to delete.
 */
export async function deletePlayer(player: Player): Promise<void> {
  await db.delete(PlayerTable).where(
    eq(PlayerTable.userId, player.userId),
  );
}

/**
 * Inserts a new Tipp or updates an existing tipp
 * @param tipp The new tipp.
 */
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

/**
 * Updates the points of the player.
 * @param playerId The id of the player.
 * @param newPoints The new points of the player.
 */
export async function updatePlayerPoints(playerId: string, newPoints: number): Promise<void> {
  try {
    await db.update(PlayerTable).set({ points: newPoints }).where(eq(PlayerTable.userId, playerId));
  } catch (error) {
    console.error("Error updating player points:", error);
    throw error;
  }
}

/**
 * Marks tipp which points were already added to the player points.
 * @param userId The id of the player.
 * @param matchID The id of the match.
 */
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

/**
 * Returns all Players with existing tipps.
 * @returns The list of players.
 */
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