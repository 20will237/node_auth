
import express from "express"
import connectDB from "./db/connectDB.js"
import dotenv from "dotenv"

import authRoutes from "./routes/authRoutes.js"

dotenv.config()

const  app = express()
app.use(express.json())

app.get('/', (req, res) =>{
    res.send("Hello Wolrd !")
})

app.use("/api/auth", authRoutes)



app.listen(3000, () =>{
    connectDB()
    console.log("Server running on port 3000")
})
