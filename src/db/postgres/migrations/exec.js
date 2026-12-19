import 'dotenv/config.js';
import fs from 'fs';
import { pool } from '../helper.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const execMigrations = async () => {
    try {
        const client = await pool.connect();
        try {
            for (const file of ['01-init.sql', '02-seed-categories.sql']) {
                const script = fs.readFileSync(
                    path.join(__dirname, file),
                    'utf8',
                );
                await client.query(script);
            }
            console.log('Migrations executed successfully!');
        } finally {
            client.release();
        }
    } finally {
        await pool.end();
    }
};

await execMigrations();
