import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { agentsTable } from "./agents.js";

export const rapportsTable = pgTable("rapports", {
  id: serial("id").primaryKey(),
  agentId: integer("agent_id").notNull().references(() => agentsTable.id),
  type: text("type").notNull(), // rapport | intervention
  titre: text("titre").notNull(),
  description: text("description"),
  statut: text("statut").notNull().default("ouvert"), // ouvert | traite | clos
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export type Rapport = typeof rapportsTable.$inferSelect;
