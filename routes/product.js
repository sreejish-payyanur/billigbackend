import express from "express"
import { postproduct,getproduct } from "../controller/product.js"

const router=express.Router()
router.post("/product",postproduct)
router.get("/product",getproduct)

export default router