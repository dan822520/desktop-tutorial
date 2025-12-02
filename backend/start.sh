#!/bin/sh

# Run migrations
echo "Running database migrations..."
cd backend
npx sequelize-cli db:migrate
echo "Running database seeders..."
npx sequelize-cli db:seed:all

# Start application
echo "Starting application..."
node dist/index.js
