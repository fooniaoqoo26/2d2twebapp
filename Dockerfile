# Stage 1: Build frontend
FROM node:20-alpine AS build

WORKDIR /app

COPY frontend/package*.json ./frontend/
RUN cd frontend && npm install
COPY frontend ./frontend
RUN cd frontend && npm run build

# Stage 2: Setup backend + serve frontend build
FROM node:20-alpine

WORKDIR /app

COPY backend/package*.json ./backend/
RUN cd backend && npm install
COPY backend ./backend

COPY --from=build /app/frontend/build ./frontend/build

WORKDIR /app/backend

EXPOSE 8080
CMD ["node", "index.js"]
