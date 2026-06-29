# MongoDB Then Frontend Plan

## Top-Level Overview

The goal is to take the current production-style in-memory backend and migrate it to MongoDB first, while keeping the current user and nested todo API shape as stable as possible. After the backend is database-backed, the next phase is to build a React frontend that consumes the API. This order keeps the backend learning path clear and avoids rebuilding frontend integration twice.

## Sub-Task 1

- **Intent**
  - Prepare the backend for MongoDB without changing the current project structure more than necessary.
- **Expected Outcomes**
  - The backend has environment-based configuration and a MongoDB connection module.
  - The project is ready to replace in-memory arrays with database models.
- **Todo List**
  1. Add dependencies needed for MongoDB and environment configuration.
  2. Add environment file support for port and MongoDB connection string.
  3. Create a database connection module.
  4. Update the server entry point so the app starts only after the database connection is ready.
- **Relevant Context**
  - Current server entry: [`src/server.js`](src/server.js:1)
  - Current app setup: [`src/app.js`](src/app.js:1)
  - Current package config: [`package.json`](package.json)
- **Status**
  - [ ] pending

## Sub-Task 2

- **Intent**
  - Replace the in-memory data layer with MongoDB models while preserving the current user-to-todo relationship.
- **Expected Outcomes**
  - There are dedicated Mongoose models for users and todos.
  - The todo model keeps user ownership through `userId`.
  - The old in-memory store is no longer the source of truth.
- **Todo List**
  1. Create a user model that matches the current learning shape.
  2. Create a todo model that stores the todo title, completed state, and user reference.
  3. Decide whether to keep the current nested route shape unchanged during migration.
  4. Remove controller dependence on [`src/data/store.js`](src/data/store.js:1).
- **Relevant Context**
  - Current in-memory store: [`src/data/store.js`](src/data/store.js:1)
  - Current user controller: [`src/controllers/userController.js`](src/controllers/userController.js:1)
  - Current todo controller: [`src/controllers/todoController.js`](src/controllers/todoController.js:1)
- **Status**
  - [ ] pending

## Sub-Task 3

- **Intent**
  - Update controllers from synchronous array logic to asynchronous database logic with minimal API behavior changes.
- **Expected Outcomes**
  - User and todo controllers use MongoDB queries instead of array operations.
  - Existing routes continue to behave the same from a client perspective.
  - Validation and not-found responses remain easy to understand.
- **Todo List**
  1. Convert user controller actions to async database-backed operations.
  2. Convert todo controller actions to async database-backed operations.
  3. Keep nested route semantics for user-owned todos.
  4. Add only the minimum error handling required for database operations.
  5. Validate all CRUD routes after the migration.
- **Relevant Context**
  - Current user routes: [`src/routes/userRoutes.js`](src/routes/userRoutes.js:1)
  - Current todo routes: [`src/routes/todoRoutes.js`](src/routes/todoRoutes.js:1)
  - Current current controller patterns: [`src/controllers/userController.js`](src/controllers/userController.js:3), [`src/controllers/todoController.js`](src/controllers/todoController.js:3)
- **Status**
  - [ ] pending

## Sub-Task 4

- **Intent**
  - Prepare the backend for frontend consumption once MongoDB is working.
- **Expected Outcomes**
  - The API can be called safely from a React app.
  - Response shapes stay consistent enough for straightforward frontend integration.
- **Todo List**
  1. Add CORS support to the backend.
  2. Keep response format consistent across user and todo routes.
  3. Confirm the API endpoints the frontend will consume.
- **Relevant Context**
  - Current app setup: [`src/app.js`](src/app.js:1)
  - Current route surface: [`src/routes/userRoutes.js`](src/routes/userRoutes.js:1), [`src/routes/todoRoutes.js`](src/routes/todoRoutes.js:1)
- **Status**
  - [ ] pending

## Sub-Task 5

- **Intent**
  - Build a simple React frontend only after the MongoDB backend is stable, so frontend work targets the final backend shape for this phase.
- **Expected Outcomes**
  - A React frontend can create users and manage todos visually.
  - The frontend uses the existing nested routes instead of requiring backend redesign.
- **Todo List**
  1. Create a React app with a simple API integration layer.
  2. Build UI for user creation and user selection.
  3. Build UI for todo list, create, update, and delete flows.
  4. Connect the frontend to the MongoDB-backed backend.
  5. Validate the full backend-plus-frontend flow.
- **Relevant Context**
  - Current backend route design: [`src/routes/userRoutes.js`](src/routes/userRoutes.js:1), [`src/routes/todoRoutes.js`](src/routes/todoRoutes.js:1)
- **Status**
  - [ ] pending