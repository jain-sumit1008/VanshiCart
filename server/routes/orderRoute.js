import express from 'express';
import authUser from '../middlewares/authUser.js';
import authSeller from '../middlewares/authSeller.js';
// FIX IS HERE
import { getAllOrders, getOrderUserId, placeOrderCOD } from '../controllers/orderController.js'; 

const orderRouter = express.Router();
orderRouter.post('/cod', authUser ,placeOrderCOD);
orderRouter.get('/user', authUser , getOrderUserId);
orderRouter.get('/seller', authSeller , getAllOrders);

export default orderRouter;