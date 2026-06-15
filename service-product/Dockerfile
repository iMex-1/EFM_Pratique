FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3001
CMD ["node", "server.js"]
# question c) docker run --network app-network service-product


#volumes:
# - mongo_data:/data/db
