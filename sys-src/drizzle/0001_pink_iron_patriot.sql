CREATE TABLE IF NOT EXISTS "Tipps" (
	"userId" integer NOT NULL,
	"teamOne" text NOT NULL,
	"teamTwo" text NOT NULL,
	"tipp" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updatedAt" timestamp
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "composite_pk" ON "Tipps" USING btree ("userId","teamOne","teamTwo");