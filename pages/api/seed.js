import { getDataSource } from '@/lib/db';
import bcrypt from 'bcryptjs';
import responses from '@/data/responses.json';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // Only allow in development
    if (process.env.NODE_ENV === 'production') {
        return res.status(403).json({ error: 'Seed is disabled in production' });
    }

    try {
        const ds = await getDataSource(); // db connection
        const userRepo = ds.getRepository('User'); //table users
        const knowledgeRepo = ds.getRepository('KnowledgeEntry');

        // Seed default admin user
        const existingAdmin = await userRepo.findOneBy({ email: 'admin@nub.ac.bd' });
        if (!existingAdmin) {
            const passwordHash = await bcrypt.hash('admin123', 10);
            await userRepo.save(
                userRepo.create({
                    email: 'admin@nub.ac.bd',
                    passwordHash,
                    name: 'Admin',
                    role: 'superadmin',
                }),
            );
        }

        // Seed knowledge base from responses.json
        const existingEntries = await knowledgeRepo.count();
        if (existingEntries === 0) {
            const categoryMap = {
                admission: 'admission',
                course: 'courses',
                department: 'departments',
                contact: 'contact',
                fee: 'fees',
                result: 'results',
                library: 'library',
                hostel: 'hostel',
                hello: 'greeting',
                thank: 'greeting',
            };

            for (const entry of responses) {
                const firstKeyword = entry.keywords[0]?.toLowerCase() || '';
                const category = Object.entries(categoryMap).find(([key]) => firstKeyword.includes(key))?.[1] || 'general';

                await knowledgeRepo.save(
                    knowledgeRepo.create({
                        keywords: entry.keywords,
                        reply: entry.reply,
                        category,
                        isActive: true,
                    }),
                );
            }
        }

        return res.status(200).json({
            message: 'Seed completed',
            admin: existingAdmin ? 'already exists' : 'created (admin@nub.ac.bd / admin123)',
            knowledge: existingEntries > 0 ? `already has ${existingEntries} entries` : `seeded ${responses.length} entries`,
        });
    } catch (error) {
        console.error('Seed error:', error);
        return res.status(500).json({ error: 'Seed failed', details: error.message });
    }
}
