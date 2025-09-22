import { type Request, type Response } from 'express'
import { handleHttp } from '../utils/error.handler.ts'
import { type HttpErrorStatus } from '../types/types.ts'
import { getBooksService } from '../services/book.service.ts'
import { getBookByIdService } from '../services/book.service.ts'


const getBooks = (req:Request, res:Response) =>{
    let statusCode:HttpErrorStatus = 500
    try {
        getBooksService().then((response) => {
            res.send(response)
        })
    } catch(err) {
        handleHttp(res, 'Something crashed your app', statusCode, err)
    }
}

export { getBooks }

const getBookById = (req:Request, res:Response) => {
    let statusCode:HttpErrorStatus = 500
    try {
        const { id } = req.params
        if (!id) {
            statusCode = 400;
            handleHttp(res, 'Book ID is required', statusCode)
            return;
        }
        getBookByIdService(id).then((response) => {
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

export { getBookById }