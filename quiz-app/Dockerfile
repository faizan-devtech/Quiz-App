# Step 1: Use Node.js image
FROM node:22-alpine

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy package files
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

# Step 5: Copy project files
COPY . .

# Step 6: Expose application port
EXPOSE 5173

# Step 7: Start React application
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
