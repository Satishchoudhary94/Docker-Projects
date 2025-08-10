# Base Node.js image
FROM node:18

# App ka working directory
WORKDIR /usr/src/app

# Dependency files copy karo
COPY package*.json ./

# Dependencies install karo
RUN npm install

# Baaki source code copy karo
COPY . .

# Port expose karo
EXPOSE 3000

# App start command
CMD ["npm", "start"]
