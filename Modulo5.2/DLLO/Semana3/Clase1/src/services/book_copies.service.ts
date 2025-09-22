import { promises as fs } from 'fs';
import type { IBookCopies } from '../interfaces/book_copies.interface.ts';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = join(__dirname, '../models/book_copies.json');

export const getBookCopiesService = async (): Promise<IBookCopies[]> => {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as IBookCopies[]
}

export const getBookCopieByIdService = async (id: number): Promise<IBookCopies | null> => {
    const bookCopies = await getBookCopiesService();
    const bookCopy = bookCopies.find((bc) => bc.id === id);
    return bookCopy || null
}