import { pgTable, serial, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  password: text("password"), // Mocking for now
  role: text("role").default("Senior IP Attorney"),
  organization: text("organization").default("Global Tech Solutions Inc."),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const ipAssets = pgTable("ip_assets", {
  id: text("id").primaryKey(), // Using string IDs like 'US-2024-0012A1'
  title: text("title").notNull(),
  type: text("type").notNull(), // 'Patent', 'Trademark', 'Copyright'
  jurisdiction: text("jurisdiction").notNull(),
  filingDate: text("filing_date").notNull(),
  status: text("status").notNull(), // 'Granted', 'Pending', 'Action Required'
  ownerId: integer("owner_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  message: text("message").notNull(),
  type: text("type").default("info"), // 'info', 'warning', 'error'
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const aiQueryHistory = pgTable("ai_query_history", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  query: text("query").notNull(),
  response: text("response").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  plan: text("plan").notNull(), // 'Free', 'Pro', 'Enterprise'
  status: text("status").notNull(), // 'Active', 'Expired'
  startDate: timestamp("start_date").defaultNow().notNull(),
  endDate: timestamp("end_date"),
});
