import { promises as fs } from 'fs'
import { type IBook } from '../interfaces/book.interface.ts'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const filePath = join(__dirname, '../models/books.json')

// get all books
const getBooksService = async (): Promise<IBook[]> => {
    const data = await fs.readFile(filePath, 'utf-8')
    return JSON.parse(data) as IBook[]
}

export { getBooksService }





// services, controllers, routes





// get book by id
const getBookByIdService = async (id: string): Promise<IBook | null> => {
    const books = await getBooksService()
    const book = books.find((b) => b.id === id)
    return book || null
}

export { getBookByIdService }

