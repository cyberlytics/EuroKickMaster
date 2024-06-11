# Stage 1: Build the Next.js app
FROM node:21 AS builder

# Set the working directory
WORKDIR /app

# Copy the package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the Next.js app
RUN npm run build

# Stage 2: Run the Next.js app in production mode
FROM node:21 AS runner

# Set the working directory
WORKDIR /app

# Copy the build output and package.json to the runner stage
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/next.config.mjs ./

# Install production dependencies
RUN npm install --production

# Expose the port that the app runs on
EXPOSE 3000

# Command to run the app
CMD ["npm", "run", "start"]
