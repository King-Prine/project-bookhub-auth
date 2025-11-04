# Dockerfile
FROM oven/bun:latest

WORKDIR /app

# copy manifests first for better cache usage
COPY package.json bun.lockb* ./

RUN bun install --production

COPY . .

EXPOSE 4000

CMD ["bun", "src/server.ts"]
