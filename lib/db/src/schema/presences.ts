import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { sql } from "drizzle-orm";
import { agentsTable } from "./agents.js";

export const presencesTable = pgTable("presences", {
  id: serial("id").primaryKey(),
  agentId: integer("agent_id").notNull().references(() => agentsTable.id),
  type: text("type").notNull(), // absence, permission
  raison: text("raison"),
  debut: timestamp("debut").notNull().default(sql`now()`),
  finPrevue: timestamp("fin_prevue"),
  finReelle: timestamp("fin_reelle"),
  statut: text("statut").notNull().default("en_cours"), // en_cours, terminee
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertPresenceSchema = createInsertSchema(presencesTable).omit({ id: true, createdAt: true });

export type Presence = typeof presencesTable.$inferSelect;
export type InsertPresence = z.infer<typeof insertPresenceSchema>;
