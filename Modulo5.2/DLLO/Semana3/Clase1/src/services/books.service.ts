import { promises as fs } from 'fs';
import type { IBook } from '../interfaces/book.interface.ts';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = join(__dirname, '../models/books.json');

export const getBooksService = async (): Promise<IBook[]> => {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data) as IBook[]
}

export const getBookByIdService = async (id: number): Promise<IBook | null> => {
    const books = await getBooksService()
    const book = books.find((b) => b.id === id);
    return book || null
}
