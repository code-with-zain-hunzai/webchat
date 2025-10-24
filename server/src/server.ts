import { createServer } from 'http';
import { exec } from 'child_process';
import app from './app.js';
import prisma from './prisma/client.js';
import { config, validateEnv } from './config/env.js';

// Validate environment variables
validateEnv();

const PORT = config.server.port;
// Create HTTP server
const httpServer = createServer(app);

// Start server with graceful error handling
const startServer = () => {
  httpServer.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });

  httpServer.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${PORT} is in use, trying to kill existing process...`);
      
      // Try to find and kill the process using the port
      exec(`lsof -ti:${PORT}`, (error: any, stdout: string) => {
        if (stdout) {
          const pids = stdout.trim().split('\n');
          pids.forEach(pid => {
            if (pid) {
              exec(`kill -9 ${pid}`, () => {
                console.log(`Killed process ${pid}`);
                // Retry starting the server after a short delay
                setTimeout(() => {
                  startServer();
                }, 1000);
              });
            }
          });
        } else {
          console.log('No process found using the port, retrying...');
          setTimeout(() => {
            startServer();
          }, 1000);
        }
      });
    } else {
      console.error('Server error:', err);
    }
  });
};

startServer();

// Graceful shutdown
const gracefulShutdown = async (signal: string) => {
  console.log(`Received ${signal}, shutting down gracefully...`);
  
  // Close the HTTP server
  httpServer.close(() => {
    console.log('HTTP server closed');
  });
  
  // Disconnect from database
  await prisma.$disconnect();
  console.log('Database disconnected');
  
  process.exit(0);
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  gracefulShutdown('uncaughtException');
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  gracefulShutdown('unhandledRejection');
});

