const express = require('express')
const app = express()
const dotenv = require('dotenv')
const crudRouter = require("./routes/crud.route")
const userRouter = require("./routes/user.route")
const connectDb = require("./config/db")
const cors = require("cors")
const PORT = 8000



dotenv.config()
connectDb()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/crud",crudRouter)
app.use("/user",userRouter)

app.listen(PORT,()=> console.log("server Started"))