import { drizzle } from 'drizzle-orm/vercel-postgres';
import { sql } from "@vercel/postgres";
import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  boolean,
} from 'drizzle-orm/pg-core';


export const db = drizzle(sql);

// creates the Players table
export const PlayerTable = pgTable(
  'Players',
  {
    userId: text("userId").primaryKey(),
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

// creates the Tipps table
export const TippTable = pgTable(
  'Tipps',
  {
    id: serial('id').primaryKey(),
    userId: text("userId").notNull(),
    matchID: integer("matchID").notNull(),
    tipp: text("tipp").notNull(),
    wasAdded: boolean("wasAdded").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at"),
  },
  (tipps) => {
    return {
      compositePrimaryKey: uniqueIndex('composite_pk').on(tipps.userId, tipps.matchID),
    };
  },
);

