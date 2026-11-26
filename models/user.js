import mongoose from "mongoose";

const userschema=new mongoose.Schema({
    "customer_name":String,
    "phone_number":Number,
    
})
const user=mongoose.model("user",userschema)
export default user