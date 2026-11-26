import express from "express"
import { postuser,getuser,getuserbyid } from "../controller/user.js"

const router=express.Router()
router.post("/user",postuser)
router.get("/user",getuser)
router.get("/user/:id",getuserbyid)

export default router