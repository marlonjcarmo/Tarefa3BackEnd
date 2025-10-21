import express from 'express';
import authRouter from './routes/auth.routes';
import productRouter from './routes/product.routes';

const app = express();
const port = process.env.PORT || 3000;

// Middleware para entender JSON
app.use(express.json());

// Rotas
app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});