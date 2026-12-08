import express from "express"
import { getorder,postorder } from "../controller/order.js";

const router = express.Router();
router.post("/order",postorder)
router.get("/order",getorder)

export default router