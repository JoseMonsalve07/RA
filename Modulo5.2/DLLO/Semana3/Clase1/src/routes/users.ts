import {Router, type Request, type Response} from 'express';
import { getUsers, getUserById } from '../controllers/users.ts';

const router: Router = Router();

router.get('/', (req: Request, res: Response) => {
    getUsers(req, res)
})

router.get('/:id', (req: Request, res: Response) => {
    getUserById(req, res)
})

export { router }