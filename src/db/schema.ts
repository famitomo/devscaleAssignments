import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const noteTable = sqliteTable("notes", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  content: text().notNull(),
});
