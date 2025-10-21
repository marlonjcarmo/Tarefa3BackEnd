import { Request, Response, NextFunction } from 'express';
import { verify } from 'jsonwebtoken';

// Definindo uma interface para estender o Request do Express
interface AuthRequest extends Request {
  userId?: string;
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  // 1. Obter o header 'Authorization' 
  const authHeader = req.headers.authorization;

  // 2. Rejeitar se não houver header 
  if (!authHeader) {
    return res.status(401).json({ message: 'Token de autenticação não fornecido.' });
  }

  // 3. O formato é "Bearer <token>"
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Token em formato inválido.' });
  }

  const token = parts[1];

  try {
    // 4. Validar o JWT
    const decoded = verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
    };

    // 5. Injetar o ID do usuário no Request para uso nos controllers
    req.userId = decoded.userId;
    return next();
  } catch (error) {
    // 6. Rejeitar se o token for inválido (expirado, assinatura errada)
    return res.status(401).json({ message: 'Token inválido ou expirado.' });
  }
};