import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { sql } from "drizzle-orm";

export const agentsTable = pgTable("agents", {
  id: serial("id").primaryKey(),
  discordId: text("discord_id").notNull().unique(),
  matricule: text("matricule").notNull().unique(),
  nom: text("nom").notNull(),
  grade: integer("grade").notNull().default(0),
  statut: text("statut").notNull().default("actif"), // actif, inactif, suspendu, renvoye, conge
  enService: boolean("en_service").notNull().default(false),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`),
});

export const serviceSessionsTable = pgTable("service_sessions", {
  id: serial("id").primaryKey(),
  agentId: integer("agent_id").notNull().references(() => agentsTable.id),
  debut: timestamp("debut").notNull().default(sql`now()`),
  fin: timestamp("fin"),
  dureeSecondes: integer("duree_secondes"),
});

export const insertAgentSchema = createInsertSchema(agentsTable).omit({ id: true, createdAt: true, updatedAt: true });
export const insertServiceSessionSchema = createInsertSchema(serviceSessionsTable).omit({ id: true });

export type Agent = typeof agentsTable.$inferSelect;
export type InsertAgent = z.infer<typeof insertAgentSchema>;
export type ServiceSession = typeof serviceSessionsTable.$inferSelect;
