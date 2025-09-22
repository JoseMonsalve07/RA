import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { router, initRoutes } from './routes/index.ts'

const app = express();

app.use(express.json())
app.use(cors())

await initRoutes();
app.use(router)


app.listen(3001, () => {
    console.log('Running');
})