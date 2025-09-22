import type { Request, Response} from 'express'
import type { IBook } from '../interfaces/book.interface.ts'
import { getBooksService, getBookByIdService } from '../services/books.service.ts'
import { handleHttp } from '../utils/error.handler.ts'
import { type HttpErrorStatus } from '../types/types.ts'


export const getBooks = (req: Request, res: Response) => {
    let statusCode: HttpErrorStatus = 500;
    try{
        getBooksService().then((response: IBook[]) => {
            res.json(response)
        })
    } catch(err) {
        handleHttp(res, 'Something crashed your app', statusCode, err)
    }
}

export const getBookById = (req:Request, res:Response) => {
    let statusCode:HttpErrorStatus = 500
    try {
        const { id } = req.params
        if (!id) {
            statusCode = 400;
            handleHttp(res, 'Book ID is required', statusCode)
            return;
        }
        const numericId = Number(id);
        if (isNaN(numericId)) {
            statusCode = 400;
            handleHttp(res, 'Book ID must be a number', statusCode);
            return;
        }
        getBookByIdService(numericId).then((response) => {
            if (response) {
                res.send(response)
            } else {
                statusCode = 404
                handleHttp(res, 'Book not found', statusCode)
            }
        })
    } catch(err) {
        handleHttp(res, 'Something crashed your app', statusCode, err)
    }
}