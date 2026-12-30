# Product Manager (MERN capstone)

Training copy for the CodeSpot lesson "Running MERN in Production". See [RUNBOOK.md](RUNBOOK.md).

## Problem statement
A small shop keeps its product list in spreadsheets. Prices get out of date and
anyone can change them.

## Overview
A web application where everyone can browse and search the products, and only an
administrator can add, edit or delete them.

## Technology stack
React, React Router, Axios, Vite · Node.js, Express · MongoDB, Mongoose · Redis, BullMQ ·
JWT, bcrypt · Jest, Supertest, Vitest, Testing Library · Docker, Nginx, GitHub Actions

## Main features
- Register, log in and log out; roles `employee` and `admin`
- Product create, read, update, delete, with categories and images
- Search and pagination, live notification when a product is added

## Architecture
React (Nginx) → Express: routes → controllers → services → Mongoose → MongoDB

Product lists are cached in Redis. A new product queues a job that a separate
worker processes: Express → Redis queue → worker → outbox file (a stand-in for email).

## Trade-offs
- Writes bump a version number instead of deleting keys; old lists expire after 60 seconds.
- A job that cannot be queued is logged and lost. The product is still saved.
- One server, so a release has a short gap.

## Requirement sheet: what is not finished
- 1: no refresh token or password reset
- 3: indexes are not declared or explained
- 4: categories can only be listed and created
- 5: search filters are not kept in the URL
- 6: responsive layout and keyboard use not checked
- 8: global state is only the signed-in user
- 10: sockets are not authenticated

## Installation
    cd backend && npm ci
    cd ../frontend && npm ci

Copy `backend/.env.example` to `backend/.env` and fill in your own values.

## Environment variables (examples only)
    NODE_ENV=development
    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/capstone
    JWT_SECRET=<a long random string>
    CLIENT_ORIGIN=http://localhost:5173

## Development commands
    cd backend && node scripts/seed.js && npm start
    cd frontend && npm run dev

## Test commands
    cd backend && npm test      # needs a local MongoDB; uses codespot_test
    cd frontend && npm test

## Deployment
`docker compose -f compose.prod.yml up --build -d`
Deployment URL: https://shop.example.com (training server, not public)

## Screenshots
![Home](docs/screenshots/home.png)
![Add product](docs/screenshots/add-product.png)
![Product page](docs/screenshots/product.png)
