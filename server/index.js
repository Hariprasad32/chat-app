import express from 'express'
import connectdb from './config/db.js'
import dotenv from "dotenv"
import app from './app.js'

dotenv.config();
connectdb();

// app.use(express.json());


app.listen(5400,()=>{
    console.log("server running ");
    
})