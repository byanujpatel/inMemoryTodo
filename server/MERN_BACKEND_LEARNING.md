# MERN Backend Fundamentals: Interview Q&A Study Guide

## Q1: What is Node.js and how does it execute JavaScript outside the browser?
* **Answer**: Node.js is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 JavaScript engine. It compiles JavaScript directly into native machine code.
* **Key Concept**: It uses an **event-driven, non-blocking I/O model** which makes it lightweight and efficient, utilizing a single-threaded event loop to handle thousands of concurrent connections without thread-context switching overhead.

---

## Q2: What is Express.js, and why do we use it over the native Node.js `http` module?
* **Answer**: Express.js is a minimal and flexible web application framework for Node.js. 
* **Why**: The native `http` module requires parsing URL strings, headers, query parameters, and request bodies manually. Express simplifies this by offering robust routing, middleware support, template engines, and simplified request/response handling.
* **Snippet (Minimal Server)**:
  ```javascript
  const express = require('express');
  const app = express();
  const PORT = 3000;

  app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
  });
  ```

---

## Q3: What is Middleware in Express, and why is `app.use(express.json())` necessary?
* **Answer**: Middleware functions are functions that have access to the Request object (`req`), the Response object (`res`), and the `next` middleware function in the application’s request-response cycle. They can execute code, modify request/response objects, end the cycle, or call the next middleware.
* **Why `express.json()`**: By default, incoming request bodies in Node/Express are raw streams of bytes. `express.json()` is a built-in middleware that parses incoming requests with JSON payloads and populates `req.body` with the parsed object.
* **Snippet**:
  ```javascript
  // Without this, req.body will be undefined
  app.use(express.json());
  ```

---

## Q4: What is REST and what are the standard HTTP methods and status codes for CRUD?
* **Answer**: REST (Representational State Transfer) is an architectural style for designing networked applications. It uses HTTP requests to post data (create), read data (get), update data, and delete data.
* **HTTP Methods**:
  * `GET`: Retrieve resource(s). Status: `200 OK`.
  * `POST`: Create a new resource. Status: `201 Created`.
  * `PUT`/`PATCH`: Update an existing resource. Status: `200 OK`.
  * `DELETE`: Remove a resource. Status: `200 OK` or `204 No Content`.
* **Common Client Error Status Codes**:
  * `400 Bad Request`: Validation failure or bad input format.
  * `401 Unauthorized`: Authentication required.
  * `404 Not Found`: Resource does not exist.

---

## Q5: How do Route parameters (e.g., `:id`) and Query parameters differ in Express?
* **Answer**: 
  * **Route Parameters (`req.params`)**: Used to identify a specific resource. Defined in the route path with a colon (e.g., `/todos/:id`).
  * **Query Parameters (`req.query`)**: Used to filter, sort, or paginate resources. Sent at the end of the URL after a `?` (e.g., `/todos?completed=true`).
* **Snippet**:
  ```javascript
  // Route Parameter Example
  app.get('/todos/:id', (req, res) => {
      const id = req.params.id; // access route parameter
  });

  // Query Parameter Example
  app.get('/todos', (req, res) => {
      const isCompleted = req.query.completed; // access query parameter
  });
  ```

