"use server";
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Player } from "../../app/server/db/interfaces";
import { deletePlayer, getAllPlayers, getAllPlayersWithTipps, getPlayerByUserId, getTippsByUserId, insertPlayer } from "../../app/server/db/transactions";



describe('Database Functions', () => {
  let TestUser: Player;

  beforeAll(async () => {

    const testUser = {
      userId: 'test1',
      name: 'Test User',
      email: 'testuser@example.com',
      points: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    TestUser= testUser;
    await insertPlayer(testUser)
  });

  afterAll(async () => {
    await deletePlayer(TestUser)
  });

  it('checks if players with tipps are fetched', async () => {
    const playersWithTipps = await getAllPlayersWithTipps();
    expect(playersWithTipps).toBeDefined();
    expect(playersWithTipps.length).toBeGreaterThan(0);
  });

  it('checks if tipps for a specific user are fetched', async () => {
    const tipps = await getTippsByUserId('user_2hn9xfKTxRfhSeOd4OCGlCAgPy7');
    expect(tipps).toBeDefined();
    expect(tipps.length).toBeGreaterThan(0);
  });

  it('checks if a specific player is fetched by id', async () => {
    const player = await getPlayerByUserId('user_2hn9xfKTxRfhSeOd4OCGlCAgPy7');
    expect(player).toBeDefined();
  });

  it('checks if all players are fetched', async () => {
    const players = await getAllPlayers();
    expect(players).toBeDefined();
    expect(players.length).toBeGreaterThan(0);
  });
});
