import express from 'express'
const sellerRouter = express.Router();
import { sellerLogin, isSellerAuth, sellerLogout } from '../controllers/sellerController.js'
import authSeller from '../middlewares/authSeller.js';

sellerRouter.post('/login', sellerLogin);
sellerRouter.get('/is-auth',authSeller, isSellerAuth);
sellerRouter.get('/logout', sellerLogout);

export default sellerRouter;