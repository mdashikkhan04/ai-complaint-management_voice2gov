# Base image for Node.js
FROM node:20-alpine

# Set the working directory
WORKDIR /usr/src/app

# Copy package.json and install dependencies
COPY package.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the NestJS application (assuming your setup has a build step)
# RUN npm run build 

# Expose the application port
EXPOSE 3000

# Command to run the application (assuming the start script points to your compiled main.js)
CMD ["npm", "run", "start:dev"]