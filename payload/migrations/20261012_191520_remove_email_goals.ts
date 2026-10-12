import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "notification_recipients" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "notification_recipients" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_notification_recipients_fk";
  
  DROP INDEX IF EXISTS "payload_locked_documents_rels_notification_recipients_id_idx";
  ALTER TABLE "form_submissions" DROP COLUMN "notification_sent";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "notification_recipients_id";
  ALTER TABLE "site_settings" DROP COLUMN "goals_leads";
  ALTER TABLE "site_settings" DROP COLUMN "goals_visitors";`)
}

export async function down({
  db,
  payload,
  req,
}: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "notification_recipients" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "form_submissions" ADD COLUMN "notification_sent" boolean DEFAULT false;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "notification_recipients_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "goals_leads" numeric;
  ALTER TABLE "site_settings" ADD COLUMN "goals_visitors" numeric;
  CREATE UNIQUE INDEX "notification_recipients_email_idx" ON "notification_recipients" USING btree ("email");
  CREATE INDEX "notification_recipients_updated_at_idx" ON "notification_recipients" USING btree ("updated_at");
  CREATE INDEX "notification_recipients_created_at_idx" ON "notification_recipients" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_notification_recipients_fk" FOREIGN KEY ("notification_recipients_id") REFERENCES "public"."notification_recipients"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_notification_recipients_id_idx" ON "payload_locked_documents_rels" USING btree ("notification_recipients_id");`)
}
