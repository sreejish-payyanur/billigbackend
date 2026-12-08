import express from "express"
import { postproduct,getproduct, deleteproduct, getproductbyid,editproduct } from "../controller/product.js"

const router=express.Router()
router.post("/product",postproduct)
router.get("/product",getproduct)
router.get("/product/:id",getproductbyid)
router.delete("/product/delete/:id",deleteproduct)
router.put("/product/edit/:id", editproduct);

export default router