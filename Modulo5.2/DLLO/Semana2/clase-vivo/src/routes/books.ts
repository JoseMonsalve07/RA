import { Router, type Request, type Response } from 'express'
import { getBooks } from '../controllers/books.ts'
import { getBookById } from '../controllers/books.ts'

const router: Router = Router()

router.get('/', (req:Request, res:Response) => {
    getBooks(req, res)
})

router.get('/:id', (req:Request, res:Response) => {
    const { id } = req.params;
    if (id) {
        getBookById(req, res);
    } else {
        res.status(400).send({ error: 'Book ID is required' });
    }
})

export { router }