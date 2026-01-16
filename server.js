import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import userRoutes from "./routes/userRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import cors from "cors"

 

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

app.get("/", async (req, res) => {
  res.status(200).json({ message: "you are logged in" })
})

app.use("/api/user", userRoutes)
app.use("/api/auth", authRoutes)

app.use(cors({
  origins:"http://localhost:5173",
  credentials:true
}))

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.error(error))

const PORT = 8000

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})  