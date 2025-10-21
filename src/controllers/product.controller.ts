import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

// Leitura (Pública) 
export const getAllProducts = async (req: Request, res: Response) => {
  const products = await prisma.product.findMany();
  return res.status(200).json(products);
};

// Escrita (Protegida)
export const createProduct = async (req: Request, res: Response) => {
  const { name, description, price } = req.body;

  if (!name || !price) {
    return res
      .status(400)
      .json({ message: 'Nome e preço são obrigatórios.' });
  }

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price: parseFloat(price),
    },
  });

  return res.status(201).json(product);
};

// Atualização (Protegida)
export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, description, price } = req.body;

  try {
    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        price: price ? parseFloat(price) : undefined,
      },
    });
    return res.status(200).json(product);
  } catch (error) {
    return res.status(404).json({ message: 'Produto não encontrado.' });
  }
};

// Deleção (Protegida)
export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.product.delete({ where: { id } });
    return res.status(204).send(); // 204 No Content
  } catch (error) {
    return res.status(404).json({ message: 'Produto não encontrado.' });
  }
};