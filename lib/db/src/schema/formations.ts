import { pgTable, serial, integer, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { sql } from "drizzle-orm";
import { agentsTable } from "./agents.js";

export const formationsTable = pgTable("formations", {
  id: serial("id").primaryKey(),
  nom: text("nom").notNull(),
  description: text("description"),
  formateurId: integer("formateur_id").references(() => agentsTable.id),
  statut: text("statut").notNull().default("planifiee"), // planifiee, en_cours, terminee
  debut: timestamp("debut"),
  fin: timestamp("fin"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const formationParticipantsTable = pgTable("formation_participants", {
  id: serial("id").primaryKey(),
  formationId: integer("formation_id").notNull().references(() => formationsTable.id),
  agentId: integer("agent_id").notNull().references(() => agentsTable.id),
  present: boolean("present").notNull().default(false),
  resultat: text("resultat"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertFormationSchema = createInsertSchema(formationsTable).omit({ id: true, createdAt: true });
export const insertFormationParticipantSchema = createInsertSchema(formationParticipantsTable).omit({ id: true, createdAt: true });

export type Formation = typeof formationsTable.$inferSelect;
export type InsertFormation = z.infer<typeof insertFormationSchema>;
export type FormationParticipant = typeof formationParticipantsTable.$inferSelect;
