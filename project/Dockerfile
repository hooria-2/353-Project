FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY drizzle ./drizzle
COPY lib/db  ./lib/db
COPY drizzle.config.ts ./

COPY . .
RUN npm run build 


EXPOSE 3000

CMD npx drizzle-kit migrate && \
    npx tsx lib/db/seed.ts && \
    npm start 