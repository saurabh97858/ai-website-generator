import { integer, pgTable, varchar, timestamp, json, text } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  credits: integer().default(2),
  email: varchar({ length: 255 }).notNull().unique(),
});

export const projectTable = pgTable("projects", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  projectId: varchar({ length: 255 }).notNull(),
  createdBy: varchar({ length: 255 })
    .notNull()
    .references(() => usersTable.email),
  createdOn: timestamp().defaultNow(),
});

export const frameTable = pgTable("frames", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  frameId: varchar({ length: 255 }).notNull(),
  designCode: text(), // ✅ fixed (use function, not raw type)
  projectId: varchar({ length: 255 })
    .notNull()
    .references(() => projectTable.projectId),
  createdOn: timestamp().defaultNow(),
});

export const chatTable = pgTable("chats", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  chatMessage: json().notNull(),
  frameId: varchar({ length: 255 }) // ✅ added consistent length
    .references(() => frameTable.frameId),
  createdOn: timestamp().defaultNow(),
  createdBy: varchar({ length: 255 })
    .notNull()
    .references(() => usersTable.email),
});
