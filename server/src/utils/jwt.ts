import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

const JWT_SECRET = config.jwt.secret!;
const JWT_REFRESH_SECRET = config.jwt.refreshSecret!;

export interface TokenPayload {
  id: string;
  email: string;
  username: string;
}

export const generateAccessToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: config.jwt.accessTokenExpiry });
};

export const generateRefreshToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: config.jwt.refreshTokenExpiry });
};

export const verifyAccessToken = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch (error) {
    return null;
  }
};

export const verifyRefreshToken = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, JWT_REFRESH_SECRET) as TokenPayload;
  } catch (error) {
    return null;
  }
};

