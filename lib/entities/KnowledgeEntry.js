import { EntitySchema } from "typeorm";

export const KnowledgeEntry = new EntitySchema({
  name: "KnowledgeEntry",
  tableName: "knowledge_entries",
  columns: {
    id: {
      type: "uuid",
      primary: true,
      generated: "uuid",
    },
    keywords: {
      type: "text",
      array: true, // PostgreSQL text[] array
    },
    reply: {
      type: "text",
    },
    category: {
      type: "varchar",
      length: 100,
      nullable: true,
    },
    isActive: {
      type: "boolean",
      default: true,
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
    updatedAt: {
      type: "timestamp",
      updateDate: true,
    },
  },
});