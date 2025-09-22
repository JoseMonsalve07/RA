import {Router, type Request, type Response} from 'express';
import { getBooks, getBookById } from '../controllers/books.ts';

const router : Router = Router()

router.get('/', (req: Request, res: Response) => {
    getBooks(req, res)
})

router.get('/:id', (req: Request, res: Response) => {
    getBookById(req, res)
})

export { router }