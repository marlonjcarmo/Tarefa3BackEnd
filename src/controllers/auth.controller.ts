import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { compare, hash } from 'bcryptjs'; 
import { sign } from 'jsonwebtoken'; 
import { loginSchema, registerSchema } from '../validators/auth.validator';

// Função para criar um novo usuário [cite: 11]
export const register = async (req: Request, res: Response) => {
  try {
    // 1. Validar o corpo da requisição com Zod 
    const { name, email, password } = registerSchema.parse(req.body);

    // 2. Verificar se o usuário já existe
    const userExists = await prisma.user.findUnique({ where: { email } });
    if (userExists) {
      return res.status(400).json({ message: 'E-mail já cadastrado.' });
    }

    // 3. Criptografar a senha (Bcrypt) 
    const passwordHash = await hash(password, 8);

    // 4. Salvar no banco
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: passwordHash,
      },
    });

    // 5. Gerar o Token JWT 
    const token = sign(
      { userId: user.id },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' } 
    );

    // 6. Retornar token
    return res.status(201).json({ token });
  } catch (error: any) {
    // Erro de validação do Zod
    if (error.errors) {
      return res.status(400).json({ errors: error.errors });
    }
    return res.status(500).json({ message: 'Erro interno do servidor.' });
  }
};

// Função de Login 
export const login = async (req: Request, res: Response) => {
  try {
    // 1. Validar o corpo
    const { email, password } = loginSchema.parse(req.body);

    // 2. Buscar usuário
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    // 3. Comparar senhas
    const isPasswordValid = await compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    // 4. Gerar Token JWT
    const token = sign(
      { userId: user.id },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' } 
    );

    // 5. Retornar token 
    return res.status(200).json({ token });
  } catch (error: any) {
    if (error.errors) {
      return res.status(400).json({ errors: error.errors });
    }
    return res.status(500).json({ message: 'Erro interno do servidor.' });
  }
};

// Função para buscar dados do usuário autenticado 
export const getMe = async (req: Request, res: Response) => {
  // O req.userId é injetado pelo middleware de autenticação
  const userId = (req as any).userId;

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, createdAt: true }, // Nunca retornar a senha
    });

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Erro interno do servidor.' });
  }
};