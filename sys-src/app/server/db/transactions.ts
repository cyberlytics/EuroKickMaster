"use server";
import { Player, Tipp } from './interfaces';
import { PlayerTable, TippTable, db } from './schema';
import { and, eq } from 'drizzle-orm';

export async function getAllPlayers(): Promise<Player[]> {
  const result = await db.select().from(PlayerTable);
  return result;
}

export async function getTippsByUserId(id: string): Promise<Tipp[]> {
  const result = await db.select().from(TippTable).where(eq(TippTable.userId, id));
  return result;
}

export async function getPlayerByUserId(id: string): Promise<Player> {
  const result = await db.select().from(PlayerTable).where(eq(PlayerTable.userId, id));
  return result[0];
}

export async function insertPlayer(player: Player): Promise<void> {
  await db.insert(PlayerTable).values(player);
}

export async function insertOrUpdateTipp(tipp: Tipp): Promise<void> {
    const existingTipp = await db.select().from(TippTable)
      .where(and(
        eq(TippTable.userId, tipp.userId),
        eq(TippTable.teamOne, tipp.teamOne),
        eq(TippTable.teamTwo, tipp.teamTwo))
      );
  if (existingTipp.length > 0) {
    await db.update(TippTable).set({tipp:tipp.tipp, updatedAt: new Date()}).where(and(
        eq(TippTable.userId, tipp.userId),
        eq(TippTable.teamOne, tipp.teamOne),
        eq(TippTable.teamTwo, tipp.teamTwo))
      );
  } else {
    await db.insert(TippTable).values(tipp);
  }
}
