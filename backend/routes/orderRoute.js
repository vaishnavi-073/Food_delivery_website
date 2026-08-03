import express from "express"
import authMiddleware from './../middleware/auth.js';
import { placeOrder, verifyOrder, userOrders,listOrders,updateStatus, verifyRazorpay, placeOrderCod } from "../controllers/orderController.js";

const orderRouter = express.Router();

orderRouter.post("/place",authMiddleware,placeOrder);
orderRouter.post("/placecod",authMiddleware,placeOrderCod);
orderRouter.post("/verify", verifyOrder)
orderRouter.post("/verifyrazorpay", authMiddleware, verifyRazorpay)
orderRouter.post("/userorders",authMiddleware,userOrders)
orderRouter.get('/list',listOrders)
orderRouter.post('/status', updateStatus)

export default orderRouter;

