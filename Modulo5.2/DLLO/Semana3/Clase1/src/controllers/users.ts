import type { Request, Response } from "express";
import type { IUser } from '../interfaces/user.interface.ts';
import { getUsersService, getUserByIdService } from "../services/users.service.ts";
import { handleHttp } from '../utils/error.handler.ts'
import { type HttpErrorStatus } from '../types/types.ts'
import { stat } from "fs";

export const getUsers = (req: Request, res: Response) => {
    let statusCode: HttpErrorStatus = 500;
    try{
        getUsersService().then((response: IUser[]) => {
            res.json(response)
        })
    } catch(err) {
        handleHttp(res, 'Something crashed your app', statusCode, err)
    }
}

export const getUserById = (req: Request, res: Response) => {
    let statusCode: HttpErrorStatus = 500;
    try{
        const { id } = req.params
        if(!id){
            statusCode = 400;
            handleHttp(res, 'User ID is required', statusCode)
            return;
        }
        const numericId = Number(id);
        if (isNaN(numericId)) {
            statusCode = 400;
            handleHttp(res, 'User ID must be a number', statusCode);
            return;
        }
        getUserByIdService(numericId).then((response) => {
            if(response) {
                res.send(response)
            } else {
                statusCode = 404
                handleHttp(res, 'User not found', statusCode)
            }
        })
    } catch(err) {
        handleHttp(res, 'Something crashed your app', statusCode, err)
    }
}