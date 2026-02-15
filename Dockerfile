FROM node:20-slim

EXPOSE 3000

WORKDIR /app

COPY . .
RUN npm install && npm run build

ENV NODE_ENV=production

CMD ["npm", "run", "start"]