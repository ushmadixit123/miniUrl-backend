import express from "express";
import { signup , login } from "../controller/Authcontroller.js";
import authMiddleware from '../middleware/authMiddleware.js';
import { changePassword } from "../controller/accountController.js";

const router = express.Router();

router.post('/signup', signup );
router.put('/change-password',authMiddleware, changePassword );
router.post('/login', login);

export default router;