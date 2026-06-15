FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]

# b. Gestion de JWT_SECRET : Passer la variable de manière sécurisée via les variables d'environnement dans le fichier docker-compose.yml ou un fichier .env non suivi par Git.
# c. Connexion RabbitMQ : Utiliser le nom du service Docker Compose de RabbitMQ (ex: amqp://rabbitmq:5672) à la place de localhost. Docker résout automatiquement le nom du conteneur en IP grâce au réseau partagé.
