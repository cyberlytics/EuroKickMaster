ALTER TABLE "Tipps" ADD COLUMN "id" serial NOT NULL;--> statement-breakpoint
ALTER TABLE "Tipps" ADD COLUMN "updated_at" timestamp;--> statement-breakpoint
ALTER TABLE "Tipps" DROP COLUMN IF EXISTS "updatedAt";