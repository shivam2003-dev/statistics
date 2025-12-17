# Use Node.js as the base image
FROM node:20-slim

# Set working directory
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Install dependencies
RUN pnpm install

# Copy source code
COPY . .

# Expose port for Vite
EXPOSE 5173

# Default command for development
CMD ["pnpm", "dev", "--host"]
