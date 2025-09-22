import { promises as fs } from 'fs';
import type { IUser } from '../interfaces/user.interface.ts';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = join(__dirname, '../models/users.json');

export const getUsersService = async (): Promise<IUser[]> => {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as IUser[]
}

export const getUserByIdService = async (id: number): Promise<IUser | null> => {
    const users = await getUsersService();
    const user = users.find((u) => u.id === id);
    return user || null
}