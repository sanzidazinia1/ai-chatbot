import { EntitySchema } from 'typeorm';

export const User = new EntitySchema({
    name: 'User',
    tableName: 'users',
    columns: {
        id: {
            type: 'uuid',
            primary: true,
            generated: 'uuid',
        },
        email: {
            type: 'varchar',
            length: 255,
            unique: true,
        },
        passwordHash: {
            type: 'varchar',
            length: 255,
        },
        name: {
            type: 'varchar',
            length: 255,
        },
        role: {
            type: 'varchar',
            length: 50,
            default: 'admin',
        },
        createdAt: {
            type: 'timestamp',
            createDate: true,
        },
        updatedAt: {
            type: 'timestamp',
            updateDate: true,
        },
    },
});
