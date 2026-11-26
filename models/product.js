import mongoose from "mongoose";

const productschema=new mongoose.Schema({
    "items":String,
    "price":Number,
    "qty":Number
})
const product=mongoose.model("product",productschema)
export default product