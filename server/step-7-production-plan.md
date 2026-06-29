# Step 7 Production Plan

## Top-Level Overview

The goal is to evolve the current single-file in-memory todo API into a production-style backend in two phases. Phase 1 keeps in-memory storage but introduces a proper backend folder structure and a multi-user data model. Phase 2 replaces in-memory storage with MongoDB, adds authentication, and scopes todo access to the authenticated user. This keeps the learning path incremental while matching how a real MERN backend is organized.

## Sub-Task 1

- **Intent**
  - Introduce a production-style project layout without changing the core learning model too early. This separates routing from business logic and prepares the codebase for later database and auth work.
- **Expected Outcomes**
  - The backend no longer keeps all route logic in [`app.js`](app.js).
  - The codebase has dedicated files for app setup, routes, controllers, and in-memory data.
  - The app still works with in-memory storage.
- **Todo List**
  1. Create a `src` layout for app setup, routes, controllers, and data storage.
  2. Move todo route handlers out of [`app.js`](app.js) into route and controller files.
  3. Move in-memory arrays into a dedicated module so they can later be replaced cleanly.
  4. Keep response shapes and CRUD behavior aligned with the current app where practical.
  5. Validate that all current routes still work after the refactor.
- **Relevant Context**
  - Current monolith: [`app.js`](app.js)
  - Current package config: [`package.json`](package.json)
  - Current todo shape is inferred from [`app.post("/todos", ...)`](app.js:29)
- **Status**
  - [ ] pending

## Sub-Task 2

- **Intent**
  - Extend the in-memory design from a global todo list to a multi-user learning model. This introduces the user and todo relationship before adding a real database.
- **Expected Outcomes**
  - There is an in-memory users collection and an in-memory todos collection.
  - Each todo belongs to a user.
  - The API can create users and create todos for a specific user.
  - Todo reads are user-scoped rather than global.
- **Todo List**
  1. Define a simple in-memory user shape and todo shape with user ownership.
  2. Add user routes for creating and listing users.
  3. Update todo routes so todos are created for a user and fetched per user.
  4. Keep the design simple and avoid auth in this phase.
  5. Validate multi-user behavior with manual API tests.
- **Relevant Context**
  - Current in-memory data: [`const todos = []`](app.js:9)
  - Current single-resource lookup pattern: [`app.get("/todos/:id", ...)`](app.js:18)
  - Current update and delete patterns: [`app.put("/todos/:id", ...)`](app.js:48), [`app.delete("/todos/:id", ...)`](app.js:69)
- **Status**
  - [ ] pending

## Sub-Task 3

- **Intent**
  - Prepare the backend for real persistence and production identity handling by moving from in-memory data to MongoDB with a user-authenticated todo flow.
- **Expected Outcomes**
  - The backend has database configuration and Mongoose models for users and todos.
  - Users can register and log in.
  - Authentication middleware identifies the current user.
  - Todo CRUD is limited to the authenticated user's records.
- **Todo List**
  1. Add environment-based configuration for port, database URL, and auth secrets.
  2. Add MongoDB connection setup and Mongoose models for users and todos.
  3. Introduce auth routes and controllers for register and login.
  4. Add auth middleware to protect todo routes.
  5. Replace in-memory todo operations with database-backed user-scoped operations.
  6. Validate auth flow and protected todo CRUD behavior.
- **Relevant Context**
  - Current package config: [`package.json`](package.json)
  - Current app entry point: [`app.js`](app.js)
  - Current learning notes: [`INTERVIEW_ONLY_TODO_APP_GUIDE.md`](INTERVIEW_ONLY_TODO_APP_GUIDE.md), [`FINAL_INTERVIEW_QA_LIST.md`](FINAL_INTERVIEW_QA_LIST.md)
- **Status**
  - [ ] pending

## Sub-Task 4

- **Intent**
  - Keep the project ready for the later frontend work and PostgreSQL comparison without mixing too many changes into one implementation pass.
- **Expected Outcomes**
  - The backend exposes a stable API shape that a React frontend can consume.
  - The project is ready for a later PostgreSQL phase with minimal conceptual confusion.
- **Todo List**
  1. Keep route naming and response formats consistent across the in-memory and MongoDB phases.
  2. Document the API flow so frontend integration is straightforward.
  3. Defer PostgreSQL until the MongoDB version is complete and understood.
- **Relevant Context**
  - Current route response patterns in [`app.js`](app.js)
- **Status**
  - [ ] pending