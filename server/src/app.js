import express from "express"
import userRoutes from "./routes/userRoutes.js"
import todoRoutes from "./routes/todoRoutes.js"
import cors from "cors"

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Health Check
app.get("/",(req,res)=>{
    res.status(200).json({success:true,message:"API is running"})
})

app.use("/users",userRoutes)
app.use("/users",todoRoutes)

export default app
