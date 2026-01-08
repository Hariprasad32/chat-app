import express from 'express'
import cors from 'cors';
import authRoutes from './routes/authRoutes'
import cookieParser from 'cookie-parser'

const app = express();

app.use(cors({origin:"http://localhost:5173",credentials:true}));
app.use(express.json());
app.use(cookieParser())

app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});


app.use("/api/auth",authRoutes);


export default app;