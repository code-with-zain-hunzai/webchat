#!/bin/bash

# Setup script for WebChat environment variables

echo "Setting up environment variables for WebChat..."

# Server environment variables
cat > server/.env << EOF
# Database
DATABASE_URL=mysql://username:password@localhost:3306/webchat

# JWT Secrets (generate secure random strings)
JWT_SECRET=$(openssl rand -base64 32)
JWT_REFRESH_SECRET=$(openssl rand -base64 32)

# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
EOF

# Client environment variables
cat > client/.env.local << EOF
NEXT_PUBLIC_SERVER_URL=http://localhost:5000
EOF

echo "Environment files created successfully!"
echo ""
echo "IMPORTANT: Please update the DATABASE_URL in server/.env with your actual database credentials."
echo ""
echo "To start the application:"
echo "1. Start the server: cd server && npm run dev"
echo "2. Start the client: cd client && npm run dev"
echo ""
echo "The chat application will be available at http://localhost:3000"
