# Product Manager (MERN capstone)

Training copy for the CodeSpot lesson "Running MERN in Production". See [RUNBOOK.md](RUNBOOK.md).

## Problem statement
A small shop keeps its product list in spreadsheets. Prices get out of date and
anyone can change them.

## Overview
A web application where everyone can browse and search the products, and only an
administrator can add, edit or delete them.

## Technology stack
React, React Router, Axios, Vite · Node.js, Express · MongoDB, Mongoose ·
JWT, bcrypt · Jest, Supertest, Vitest, Testing Library · Docker, Nginx, GitHub Actions

## Main features
- Register, log in and log out; roles `employee` and `admin`
- Product create, read, update, delete, with categories and images
- Search and pagination, live notification when a product is added

## Architecture
React (Nginx) → Express: routes → controllers → services → Mongoose → MongoDB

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
