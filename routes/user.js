import express from "express"
import { postuser,getuser,getuserbyid, removeuser } from "../controller/user.js"

const router=express.Router()
router.post("/user",postuser)
router.get("/user",getuser)
router.get("/user/:id",getuserbyid)
router.delete("/user/deleteuser/:id",removeuser)

export default router