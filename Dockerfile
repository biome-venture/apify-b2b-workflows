FROM node:20-alpine

WORKDIR /app
COPY package.json ./
COPY mcp-server ./mcp-server

ENTRYPOINT ["node", "mcp-server/index.mjs"]
