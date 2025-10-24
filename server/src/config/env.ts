import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const config = {
  // Database
  database: {
    url: process.env.DATABASE_URL || 'mysql://username:password@localhost:3306/webchat',
  },
  
  // JWT
  jwt: {
    secret: process.env.JWT_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    accessTokenExpiry: '15m',
    refreshTokenExpiry: '7d',
  },
  
  // Server
  server: {
    port: parseInt(process.env.PORT || '5000', 10),
    nodeEnv: process.env.NODE_ENV || 'development',
  },
  
  // Cookies
  cookies: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
  },
};

// Validate required environment variables
export function validateEnv() {
  const requiredVars = [
    'JWT_SECRET',
    'JWT_REFRESH_SECRET',
  ];

  const missingVars = requiredVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    throw new Error(`Missing required environment variables: ${missingVars.join(', ')}`);
  }

  // Validate JWT secret lengths
  if (config.jwt.secret && config.jwt.secret.length < 12) {
    throw new Error('JWT_SECRET must be at least 32 characters long');
  }
  
  if (config.jwt.refreshSecret && config.jwt.refreshSecret.length < 12) {
    throw new Error('JWT_REFRESH_SECRET must be at least 32 characters long');
  }
}
