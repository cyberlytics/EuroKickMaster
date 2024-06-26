"use server";
import { describe, it, expect } from 'vitest';
import { getAllPlayers, getAllPlayersWithTipps, getPlayerByUserId, getTippsByUserId } from "../../app/server/db/transactions";



describe('Database Functions', () => {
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
