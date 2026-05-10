import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/User.js";
import { Conversation } from "./entities/Conversation.js";
import { Message } from "./entities/Message.js";
import { KnowledgeEntry } from "./entities/KnowledgeEntry.js";

let dataSource;

export async function getDataSource() {
  if (dataSource && dataSource.isInitialized) {
    return dataSource;
  }

  dataSource = new DataSource({
    type: "postgres",
    url: process.env.DATABASE_URL,
    synchronize: true, // auto-creates tables in dev — use migrations in production
    logging: false,
    entities: [User, Conversation, Message, KnowledgeEntry],
  });

  await dataSource.initialize();
  return dataSource;
}