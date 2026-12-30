FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

# folders the app writes to, owned by a user without root rights
RUN mkdir -p uploads/products logs && chown -R node:node uploads logs
USER node

ENV NODE_ENV=production

# which build is running? shown in logs and in error reports
ARG RELEASE=dev
ENV RELEASE=$RELEASE

EXPOSE 5000

CMD ["node", "src/server.js"]
