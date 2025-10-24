#!/bin/bash

# Database Initialization Script
# This script will set up the database and run migrations

echo "🚀 Initializing database..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Copying from .env.example..."
    cp .env.example .env
    echo "✅ .env file created. Please update DATABASE_URL and other secrets!"
    echo ""
fi

# Generate Prisma Client
echo "📦 Generating Prisma Client..."
npx prisma generate

# Run migrations
echo "🔄 Running database migrations..."
npx prisma migrate dev --name init

echo ""
echo "✅ Database initialization complete!"
echo ""
echo "Next steps:"
echo "1. Update your .env file with correct DATABASE_URL and JWT secrets"
echo "2. Run 'npm run dev' to start the server"

