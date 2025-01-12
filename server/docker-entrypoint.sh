#!/bin/bash

# Wait for the PostgreSQL server to be ready
until nc -z postgres 5432; do
  echo "Waiting for PostgreSQL..."
  sleep 1
done

# Run migrations
npx sequelize-cli db:migrate

# Start the application
exec node server.js
