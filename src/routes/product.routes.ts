import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from '../controllers/product.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const productRouter = Router();

// Rota de Leitura (GET) - Pública 
productRouter.get('/', getAllProducts);

// Rotas de Escrita (POST, PUT, DELETE) - Protegidas 
productRouter.post('/', authMiddleware, createProduct);
productRouter.put('/:id', authMiddleware, updateProduct);
productRouter.delete('/:id', authMiddleware, deleteProduct);

export default productRouter;