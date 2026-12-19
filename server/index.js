

import express from "express"
import dotenv from "dotenv"
import connectDb from "./utils/connectDb.js"
dotenv.config()


const app=express()
const PORT=process.env.PORT || 5000

app.get("/",(req,res)=>{
    res.json({message:"Examnotes AI Backend Running"})
})
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
    connectDb()
})