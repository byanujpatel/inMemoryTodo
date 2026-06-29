# InMemory Todo App

A full-stack learning project built to understand backend and frontend fundamentals step by step.

## Project Structure

```txt
inMemory-todo-app/
  client/
  server/
```

## Tech Stack

### Client
- React
- Vite
- Tailwind CSS
- Axios

### Server
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- cors

## What is built so far

### Frontend
- React + Vite setup
- Tailwind CSS setup
- Dashboard layout with user panel and todo panel
- Controlled inputs using React state
- Local user creation in UI
- Local selected-user based todo rendering
- Local todo creation for selected user

### Backend
- Express server with modular folder structure
- MongoDB Atlas connection
- Mongoose models for users and todos
- Nested routes for user-owned todos
- CRUD controllers for users and todos
- CORS-ready backend for frontend integration

## Current Folder Responsibilities

### [`client`](client)
Contains the React frontend UI.

### [`server`](server)
Contains the Express backend, MongoDB connection, routes, controllers, and models.

## Important API Shape

### Users
- `POST /users`
- `GET /users`

### Todos
- `POST /users/:userId/todos`
- `GET /users/:userId/todos`
- `GET /users/:userId/todos/:todoId`
- `PUT /users/:userId/todos/:todoId`
- `DELETE /users/:userId/todos/:todoId`

## Run Locally

### 1. Start backend
Inside [`server`](server):

```bash
npm install
npm run dev
```

### 2. Start frontend
Inside [`client`](client):

```bash
npm install
npm run dev
```

## Environment Variables
Create [`server/.env`](server/.env) and add:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

## Suggested Git Ignore

### For [`client/.gitignore`](client/.gitignore)
This already exists in the Vite app and should ignore:
- `node_modules`
- `dist`
- logs
- local editor files

### For [`server/.gitignore`](server/.gitignore)
Add this file with:

```gitignore
node_modules
.env
.DS_Store
npm-debug.log*
```

## What this project teaches
- Express fundamentals
- REST API design
- Route and controller separation
- MongoDB and Mongoose basics
- React state and controlled inputs
- Tailwind layout basics
- Parent-child data relationships between users and todos
- Full-stack thinking with separate client and server apps

## Next Step
- Connect frontend to backend using Axios
- Replace local frontend state with real API data
