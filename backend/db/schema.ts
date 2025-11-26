import { sql } from "drizzle-orm"
import { text, boolean, pgTable, uuid } from "drizzle-orm/pg-core"

export const todo = pgTable("todo", {
  id: uuid()
    .unique()
    .notNull()
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  text: text("text").notNull(),
  done: boolean("done").default(false).notNull(),
})
