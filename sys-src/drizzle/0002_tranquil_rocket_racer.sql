DROP INDEX IF EXISTS "composite_pk";--> statement-breakpoint
ALTER TABLE "Tipps" ADD COLUMN "matchID" text NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "composite_pk" ON "Tipps" USING btree ("userId","matchID");--> statement-breakpoint
ALTER TABLE "Tipps" DROP COLUMN IF EXISTS "teamOne";--> statement-breakpoint
ALTER TABLE "Tipps" DROP COLUMN IF EXISTS "teamTwo";