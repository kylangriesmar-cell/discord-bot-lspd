import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { sql } from "drizzle-orm";
import { agentsTable } from "./agents.js";

export const patrouillesTable = pgTable("patrouilles", {
  id: serial("id").primaryKey(),
  zone: text("zone").notNull(),
  chefId: integer("chef_id").notNull().references(() => agentsTable.id),
  statut: text("statut").notNull().default("en_cours"), // en_cours, terminee
  debut: timestamp("debut").notNull().default(sql`now()`),
  fin: timestamp("fin"),
  notes: text("notes"),
});

export const patrouilleMembresTable = pgTable("patrouille_membres", {
  id: serial("id").primaryKey(),
  patrouilleId: integer("patrouille_id").notNull().references(() => patrouillesTable.id),
  agentId: integer("agent_id").notNull().references(() => agentsTable.id),
  dateRejoint: timestamp("date_rejoint").notNull().default(sql`now()`),
  dateQuitte: timestamp("date_quitte"),
});

export const insertPatrouilleSchema = createInsertSchema(patrouillesTable).omit({ id: true });
export const insertPatrouilleMembreSchema = createInsertSchema(patrouilleMembresTable).omit({ id: true });

export type Patrouille = typeof patrouillesTable.$inferSelect;
export type InsertPatrouille = z.infer<typeof insertPatrouilleSchema>;
export type PatrouilleMembre = typeof patrouilleMembresTable.$inferSelect;
