import { drizzle } from 'drizzle-orm/vercel-postgres';
import { sql } from "@vercel/postgres";
import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';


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
      uniqueIdx: uniqueIndex('unique_idx').on(users.email),
    };
  },
);

export const allPlayersQuery = await db.select().from(PlayerTable);
