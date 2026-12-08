import dotenv from "dotenv"
dotenv.config()
import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import userrouter from "./routes/user.js"
import productrouter from "./routes/product.js"
import orderrouter from "./routes/order.js"

const app=express()
const port=6089
app.use(express.json())
app.use(cors())
const connectDB=async()=>{
     try{
        await mongoose.connect(process.env.DB);
        console.log("mongoDB connected succesfully");
    }
    catch(error){
        console.error("mongoDB connection faild:",error.message);
        process.exit(1);
    }
}
connectDB();
app.use(userrouter)
app.use(productrouter)
app.use(orderrouter)
app.listen(port,()=>console.log(`http://localhost:${port}/`))