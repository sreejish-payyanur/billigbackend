import product from "../models/product.js"

export const postproduct=async(req,res)=>{
   let productdata=req.body
   await product.create(productdata)
   res.json({"msg":"items uploaded"})
}
export const getproduct=async(req,res)=>{
    let productdata=await product.find()
    res.json(productdata)
}