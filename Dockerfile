# syntax=docker/dockerfile:1

# ---- Build stage ----
FROM docker.io/library/node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ENV VITE_USE_MOCK_API=false
RUN npm run build

# ---- Runtime stage ----
FROM docker.io/library/nginx:1.31.3-trixie

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build/client /usr/share/nginx/html
COPY entrypoint.sh /entrypoint.sh

RUN chmod +x /entrypoint.sh
ENTRYPOINT ["/entrypoint.sh"]
RUN chmod 444 /etc/nginx/conf.d/default.conf

CMD ["nginx", "-g", "daemon off;"]
