import { drizzle } from 'drizzle-orm/vercel-postgres';
import { sql } from "@vercel/postgres";
import {
  integer,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';
import { eq } from "drizzle-orm";
import { Player } from './Player';


export const db = drizzle(sql);

export const PlayerTable = pgTable(
  'Players',
  {
    userId: serial("userId").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    points: integer("points").notNull(),

    createdAt: timestamp("created_at")
      .defaultNow(),
    updatedAt: timestamp("updatedAt"),
  },
  (users) => {
    return {
      uniqueEmailIdx: uniqueIndex('unique_idx').on(users.email),
    };
  },
);

export const TippTable = pgTable(
  'Tipps',
  {
    userId: integer("userId").notNull(),
    teamOne: text("teamOne").notNull(),
    teamTwo: text("teamTwo").notNull(),
    tipp: text("tipp").notNull(),

    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updatedAt"),
  },
  (tipps) => {
    return {
      compositePrimaryKey: uniqueIndex('composite_pk').on(tipps.userId, tipps.teamOne, tipps.teamTwo),
    };
  },
);

export async function getAllPlayers(): Promise<Player[]> {
  const result = await db.select().from(PlayerTable);
  console.log(result)
  return result;
}

 export async function getTippsByUserId(id: number) {
   const result = await db.select().from(TippTable).where(eq(TippTable.userId, id));
   return result;
}
