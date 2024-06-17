CREATE TABLE IF NOT EXISTS "Players" (
	"userId" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"points" integer NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updatedAt" timestamp
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "Tipps" (
	"userId" text NOT NULL,
	"teamOne" text NOT NULL,
	"teamTwo" text NOT NULL,
	"tipp" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updatedAt" timestamp
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "unique_idx" ON "Players" USING btree ("email");--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "composite_pk" ON "Tipps" USING btree ("userId","teamOne","teamTwo");