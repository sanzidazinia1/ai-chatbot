import { EntitySchema } from "typeorm";

export const Conversation = new EntitySchema({
  name: "Conversation",
  tableName: "conversations",
  columns: {
    id: {
      type: "uuid",
      primary: true,
      generated: "uuid",
    },
    sessionId: {
      type: "varchar",
      length: 255,
      nullable: true,
    },
    userName: {
      type: "varchar",
      length: 255,
      nullable: true,
    },
    userEmail: {
      type: "varchar",
      length: 255,
      nullable: true,
    },
    userMobile: {
      type: "varchar",
      length: 50,
      nullable: true,
    },
    startedAt: {
      type: "timestamp",
      createDate: true,
    },
    lastMessageAt: {
      type: "timestamp",
      nullable: true,
    },
    messageCount: {
      type: "int",
      default: 0,
    },
  },
  relations: {
    messages: {
      type: "one-to-many",
      target: "Message",
      inverseSide: "conversation",
    },
  },
});