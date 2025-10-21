import { Router } from 'express';

import { getMe, login, register } from '../controllers/auth.controller'; 

import { authMiddleware } from '../middlewares/auth.middleware'; 

const authRouter = Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.get('/me', authMiddleware, getMe); // Rota protegida

export default authRouter;