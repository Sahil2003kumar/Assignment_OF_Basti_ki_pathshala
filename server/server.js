import express, { urlencoded } from 'express'
import dotenv from 'dotenv'
import connectDb from './.config/db.js'
import userRoute from './routes/user.route.js'
import cors from 'cors'

import mongoose from 'mongoose'
dotenv.config()
connectDb();
const app = express()

app.use(express.json())
app.use(urlencoded({ extended: true }))
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.use("/booking", userRoute);


app.listen(3000, () => {
  console.log('Server is running on port 3000')
})