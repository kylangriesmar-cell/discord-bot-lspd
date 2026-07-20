import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { sql } from "drizzle-orm";

export const candidaturesTable = pgTable("candidatures", {
  id: serial("id").primaryKey(),
  discordId: text("discord_id").notNull(),
  nomIc: text("nom_ic").notNull(),
  message: text("message"),
  statut: text("statut").notNull().default("en_attente"), // en_attente, entretien, accepte, refuse
  notes: text("notes"),
  dateEntretien: text("date_entretien"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`),
});

export const insertCandidatureSchema = createInsertSchema(candidaturesTable).omit({ id: true, createdAt: true, updatedAt: true });

export type Candidature = typeof candidaturesTable.$inferSelect;
export type InsertCandidature = z.infer<typeof insertCandidatureSchema>;
