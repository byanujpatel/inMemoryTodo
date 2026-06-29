# Interview-Only Guide: Simple In-Memory Todo App

This file is only for **interview revision + learning fundamentals** from what you have built so far in [`app.js`](app.js).

---

## 1. What you have already built

You have built a small backend API using:
- **Node.js** runtime
- **Express.js** web framework
- **In-memory array** as temporary database
- **REST APIs** for create, read, update, delete
- **JSON request handling** with [`express.json()`](app.js:8)
- Unique id generation with [`crypto.randomUUID()`](app.js:27)

This is a very good starting point for MERN backend fundamentals.

---

## 2. Current flow of your app

### Imports
Your app imports [`express`](app.js:1) and [`crypto`](app.js:2).

```js
import express from "express";
import crypto from "crypto";
```

- [`express`](app.js:1) creates the server and routes.
- [`crypto`](app.js:2) generates unique todo ids.

### App setup
```js
const app = express();
const PORT = 3000;
```

- [`app`](app.js:4) is your Express application.
- [`PORT`](app.js:5) is where your server runs.

### Middleware
```js
app.use(express.json());
```

This line in [`app.use(express.json())`](app.js:8) is required so Express can read JSON from the request body.

Example request body:

```json
{
  "title": "Learn Express",
  "completed": false
}
```

Without [`express.json()`](app.js:8), [`req.body`](app.js:20) would be undefined.

### In-memory database
```js
const todos = [];
```

This line in [`todos`](app.js:11) stores todos only while the server is running.

Important interview point:
- If server restarts, all todos are lost.
- This is fine for learning, not fine for production.

---

## 3. APIs you have implemented

## GET `/`
Code: [`app.get("/", ...)`](app.js:14)

```js
app.get("/", (req, res) => {
  res.status(200).json({ success: true, todos });
});
```

### Purpose
Returns all todos.

### Interview explanation
- [`app.get()`](app.js:14) handles read requests.
- [`res.status(200)`](app.js:15) means request was successful.
- [`res.json()`](app.js:15) sends JSON response.

---

## POST `/todos`
Code: [`app.post("/todos", ...)`](app.js:19)

```js
app.post("/todos", (req, res) => {
  const { title, completed } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTodo = {
    id: crypto.randomUUID(),
    title,
    completed: completed || false,
  };

  todos.push(newTodo);
  return res.status(201).json({ success: true, todo: newTodo });
});
```

### Purpose
Creates a new todo.

### Important fundamentals
- [`req.body`](app.js:20) gives incoming JSON data.
- Validation is done using [`if (!title)`](app.js:22).
- [`400`](app.js:23) means bad request from client.
- [`201`](app.js:35) means resource created successfully.
- [`todos.push(newTodo)`](app.js:32) stores the new item.

### Interview note
`completed || false` works, but later you should understand why exact boolean handling is safer.

---

## PUT `/todos/:id`
Code: [`app.put("/todos/:id", ...)`](app.js:39)

```js
app.put("/todos/:id", (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(400).json({ success: false, message: "Todo Not found" });
  }

  if (title !== undefined) {
    todo.title = title;
  }

  if (completed !== undefined) {
    todo.completed = completed;
  }

  return res.status(200).json({ todo });
});
```

### Purpose
Updates an existing todo by id.

### Important fundamentals
- [`req.params`](app.js:40) reads route params.
- `:id` means dynamic route parameter.
- [`Array.find()`](app.js:43) returns the matching todo.
- `title !== undefined` allows partial updates.
- `completed !== undefined` is correct because `false` is a valid value.

### Interview note
For "not found", [`404`](app.js:63) is usually better than [`400`](app.js:46). Your delete route already uses `404`.

---

## DELETE `/todos/:id`
Code: [`app.delete("/todos/:id", ...)`](app.js:58)

```js
app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;
  const todoIndex = todos.findIndex((t) => t.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todos.splice(todoIndex, 1);
  return res.status(200).json({ message: "Todo deleted" });
});
```

### Purpose
Deletes a todo by id.

### Important fundamentals
- [`Array.findIndex()`](app.js:60) returns the index.
- `-1` means item not found.
- [`todos.splice()`](app.js:65) removes the item.

---

## 4. Crisp theory for interviews

### What is Express?
Express is a minimal Node.js framework used to build APIs and servers faster than using the raw `http` module.

### What is middleware?
Middleware is a function that runs before the final route handler. Example: [`express.json()`](app.js:8).

### What is REST?
REST is a way to design APIs around resources.
- `GET` → read
- `POST` → create
- `PUT` → update
- `DELETE` → remove

### What is `req` and `res`?
- `req` = incoming request data
- `res` = outgoing response sent by server

### Difference between `req.body`, `req.params`, and `req.query`
- [`req.body`](app.js:20) → JSON body data
- [`req.params`](app.js:40) → route data like `:id`
- `req.query` → URL query like `/todos?completed=true`

### What is an in-memory database?
Data is stored in a variable like [`todos`](app.js:11), not in MongoDB or a real database.

---

## 5. Production-grade thinking you should learn next

Your current app is good for fundamentals. For production, next steps are:

1. **Proper folder structure**
   - routes
   - controllers
   - models
   - middleware
   - config

2. **Environment variables**
   - `.env`
   - `process.env.PORT`
   - database URL

3. **MongoDB + Mongoose**
   - persistent storage
   - schema validation
   - real database operations

4. **Error handling middleware**
   - centralized error responses

5. **Validation**
   - check title length
   - check data types
   - reject invalid payload

6. **Security basics**
   - `helmet`
   - `cors`
   - rate limiting
   - input sanitization

7. **Logging**
   - request logs
   - error logs

8. **Testing**
   - API testing using Postman
   - later with Jest / Supertest

---

## 6. Commands and installation steps to rebuild from scratch

### Step 1: create project
```bash
mkdir inMemory-todo-app
cd inMemory-todo-app
npm init -y
```

### Step 2: install packages
```bash
npm install express
npm install --save-dev nodemon
```

### Step 3: set ES module in [`package.json`](package.json)
```json
{
  "type": "module"
}
```

### Step 4: add dev script in [`package.json`](package.json)
```json
"scripts": {
  "dev": "nodemon app.js"
}
```

Note: your current script in [`package.json`](package.json:8) uses `nodemon app`. Usually `nodemon app.js` is clearer.

### Step 5: run server
```bash
npm run dev
```

---

## 7. Minimal example to remember in interview

```js
import express from "express";

const app = express();
app.use(express.json());

const todos = [];

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  const todo = { id: Date.now().toString(), title: req.body.title };
  todos.push(todo);
  res.status(201).json(todo);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

---

## 8. How I will act as your peer programmer next

When you rebuild from scratch, follow this order:

1. Setup Node project
2. Install Express
3. Create server
4. Add middleware
5. Create in-memory todos array
6. Build `GET`
7. Build `POST`
8. Build `PUT`
9. Build `DELETE`
10. Test using Postman
11. Refactor into production-style folder structure
12. Replace in-memory storage with MongoDB

---

## 9. Best next step

Start again from scratch and rebuild this same app yourself.

While building, ask me like this:
- "Step 1 teach me setup"
- "Step 2 teach me express server"
- "Step 3 teach me post route"
- "Step 4 teach me mongodb version"

Then I will teach you in this format:
- **Concept**
- **Command**
- **Code**
- **Why this works**
- **Small interview question**
