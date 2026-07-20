import { pgTable, serial, integer, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { agentsTable } from "./agents.js";

export const sanctionsTable = pgTable("sanctions", {
  id: serial("id").primaryKey(),
  agentId: integer("agent_id").notNull().references(() => agentsTable.id),
  actorId: integer("actor_id").notNull().references(() => agentsTable.id),
  type: text("type").notNull(), // warn | mute | ban
  raison: text("raison").notNull(),
  actif: boolean("actif").notNull().default(true),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export type Sanction = typeof sanctionsTable.$inferSelect;
