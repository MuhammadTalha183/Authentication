import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './db/db.js';
import userRoutes from './routes/userRoute.js';
import errorMiddleware from './middleware/middleware.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

connectDB();

app.use('/api/auth',userRoutes);
app.listen(PORT , ()=>{
  console.log("Server is running on port ", PORT);
})


app.use(errorMiddleware);