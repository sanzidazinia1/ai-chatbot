import { EntitySchema } from "typeorm";

export const Message = new EntitySchema({
  name: "Message",
  tableName: "messages",
  columns: {
    id: {
      type: "uuid",
      primary: true,
      generated: "uuid",
    },
    sender: {
      type: "varchar",
      length: 10, // "user" or "bot"
    },
    text: {
      type: "text",
    },
    source: {
      type: "varchar",
      length: 50,
      nullable: true, // "knowledge_base", "ai", or "fallback"
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    conversation: {
      type: "many-to-one",
      target: "Conversation",
      joinColumn: { name: "conversationId" },
      inverseSide: "messages",
      onDelete: "CASCADE",
    },
  },
});