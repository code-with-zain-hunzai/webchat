import type { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt.js';

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const accessToken = req.cookies.accessToken;

  if (!accessToken) {
    res.status(401).json({ error: 'Access token required' });
    return;
  }

  const decoded = verifyAccessToken(accessToken);

  if (!decoded) {
    res.status(403).json({ error: 'Invalid or expired access token' });
    return;
  }

  req.user = decoded;
  next();
};

