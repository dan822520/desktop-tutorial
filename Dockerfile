FROM node:18-alpine

WORKDIR /app

# Copy root package files
COPY package.json package-lock.json ./

# Copy workspace package files
COPY packages/shared/package.json ./packages/shared/
COPY backend/package.json ./backend/
COPY web-admin/package.json ./web-admin/
COPY mobile-app/package.json ./mobile-app/

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build shared first
RUN npm run build -w packages/shared

# Verify source code update
RUN grep "Applying CORS" backend/src/index.ts || echo "Source code NOT updated!"

# Force clean build of backend
RUN rm -rf backend/dist && cd backend && ../node_modules/.bin/tsc src/index.ts --outDir dist --rootDir src --target ES2020 --module commonjs --esModuleInterop --resolveJsonModule && ls -l dist/index.js && ls -l src/database/seeders

# Build other workspaces (optional for backend container but good for completeness)
# RUN npm run build --workspaces

# Expose backend port
EXPOSE 3000

# Make start script executable
RUN chmod +x backend/start.sh

# Start backend using script
CMD ["./backend/start.sh"]
