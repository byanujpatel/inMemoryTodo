# Final Interview Q/A List

## Your answers review

### 1. What is middleware?
Your answer: correct.

Crisp answer:
Middleware is a function that runs between the incoming request and the final route handler. It can read or modify the request, response, or pass control to the next middleware.

### 2. Why do we use [`express.json()`](src/app.js:10)?
Your answer: correct.

Crisp answer:
We use [`express.json()`](src/app.js:10) to parse incoming JSON request bodies so we can access data using `req.body`.

### 3. Why is in-memory storage not production-ready?
Your answer: correct.

Crisp answer:
In-memory storage is not production-ready because data is stored in variables like [`todos`](src/data/store.js:1) and [`users`](src/data/store.js:2). When the server restarts, all data is lost.

---

## Final revision Q/A

### Q1. What is Node.js?
Node.js is a JavaScript runtime that lets us run JavaScript outside the browser.

### Q2. What is Express.js?
Express.js is a lightweight web framework for Node.js used to build servers and APIs.

### Q3. What is middleware?
Middleware is a function that runs before the final route handler.

### Q4. Why do we use [`express.json()`](src/app.js:10)?
We use it to parse JSON request bodies and make them available in `req.body`.

### Q5. What is an API?
An API is a way for two systems to communicate using requests and responses.

### Q6. What is REST?
REST is a style for designing APIs using resources and HTTP methods.

### Q7. What is CRUD?
CRUD stands for Create, Read, Update, and Delete.

### Q8. What does [`app.get()`](src/app.js:13) do?
[`app.get()`](src/app.js:13) creates a route that handles GET requests.

### Q9. What does [`res.status(200).json()`](src/app.js:14) do?
It sets the HTTP status code and sends a JSON response.

### Q10. What is `req` and `res`?
`req` is the incoming request object and `res` is the outgoing response object.

### Q11. Why is in-memory storage not production-ready?
Because data is stored only in memory, so it is lost after server restart.

### Q12. What is the use of `PORT` in [`src/server.js`](src/server.js:6)?
It tells the server which port to run on.

### Q13. What does [`app.listen()`](src/server.js:9) do?
[`app.listen()`](src/server.js:9) starts the server and listens for incoming requests.

### Q14. Why did we move from one file to folder structure?
Because production-style apps separate app setup, routes, controllers, and data so the code is easier to scale and maintain.

### Q15. What is the role of [`src/app.js`](src/app.js)?
[`src/app.js`](src/app.js) configures the Express app, adds middleware, and mounts routes.

### Q16. What is the role of [`src/server.js`](src/server.js:1)?
[`src/server.js`](src/server.js:1) loads environment variables, connects the database, and starts the server.

### Q17. What is the role of [`express.Router()`](src/routes/userRoutes.js:4)?
[`express.Router()`](src/routes/userRoutes.js:4) creates a modular mini-router to group related routes.

### Q18. What is a controller?
A controller contains business logic for handling requests and sending responses.

### Q19. What is a route file?
A route file maps an HTTP method and URL path to a controller function.

### Q20. Why were users introduced into the todo app?
Users were introduced because in a real multi-user app, each todo should belong to a specific user.

### Q21. What is the purpose of `userId` in a todo?
`userId` connects a todo to its owner user.

### Q22. Why do we use nested routes like `/users/:userId/todos`?
We use nested routes because todos are child resources of users.

### Q23. Why do we check whether a user exists before creating a todo?
Because a child resource should not be created for a parent resource that does not exist.

### Q24. Why did we move from in-memory arrays to MongoDB?
Because MongoDB gives persistent storage, while in-memory arrays lose data when the server restarts.

### Q25. What is Mongoose?
Mongoose is an ODM that helps Node.js applications work with MongoDB using schemas and models.

### Q26. What is a schema in Mongoose?
A schema is a blueprint that defines the shape and rules of documents.

### Q27. What is a model in Mongoose?
A model is a Mongoose object used to create, read, update, and delete documents in MongoDB.

### Q28. Why did controller functions become `async`?
Because database operations are asynchronous and return promises.

### Q29. Why do we use [`User.create()`](src/controllers/userController.js:23)?
We use [`User.create()`](src/controllers/userController.js:23) to insert a new user document into MongoDB.

### Q30. Why do we use [`User.find()`](src/controllers/userController.js:34)?
We use [`User.find()`](src/controllers/userController.js:34) to fetch user documents from MongoDB.

### Q31. Why do we use [`User.findById()`](src/controllers/todoController.js:10)?
We use [`User.findById()`](src/controllers/todoController.js:10) to verify that the parent user exists.

### Q32. Why do we use [`Todo.create()`](src/controllers/todoController.js:35)?
We use [`Todo.create()`](src/controllers/todoController.js:35) to insert a new todo document into MongoDB.

### Q33. Why do we use [`Todo.find()`](src/controllers/todoController.js:59)?
We use [`Todo.find()`](src/controllers/todoController.js:59) to fetch all todos of a specific user.

### Q34. Why do we use [`Todo.findOne()`](src/controllers/todoController.js:81)?
We use [`Todo.findOne()`](src/controllers/todoController.js:81) to fetch one specific todo owned by one specific user.

### Q35. Why do we use [`todo.save()`](src/controllers/todoController.js:127)?
We use [`todo.save()`](src/controllers/todoController.js:127) after changing fields on a fetched document so the updates are written to MongoDB.

### Q36. Why do we use `title !== undefined` and `completed !== undefined` in update logic?
Because updates are partial, and `false` is a valid value for `completed`.

### Q37. Why do we use `findOneAndDelete` for deleting a todo?
Because we want to delete only the todo that matches both the todo id and the user id.

### Q38. What is route mounting?
Route mounting means attaching a router to a base path using [`app.use()`](src/app.js:17).

### Q39. What is the difference between [`req.body`](src/controllers/userController.js:5) and [`req.params`](src/controllers/todoController.js:6)?
[`req.body`](src/controllers/userController.js:5) contains JSON data sent by the client, while [`req.params`](src/controllers/todoController.js:6) contains dynamic values from the URL path.

### Q40. What is top-level await?
Top-level await allows `await` to be used at the top level of an ES module without wrapping it in an async function.

### Q41. Why does [`await connectDB()`](src/server.js:8) work without an `async` function?
Because [`src/server.js`](src/server.js:1) is an ES module, and ES modules support top-level await.

### Q42. What is CORS?
CORS is a browser security mechanism that controls whether frontend JavaScript can access resources from a different origin.

### Q43. Why can direct browser visit work even without CORS?
Because direct browser navigation is not the same as a frontend JavaScript cross-origin request.

### Q44. Why can Postman or curl work even without CORS?
Because CORS is enforced by browsers, not by Postman or curl.

### Q45. What is an origin?
An origin is the combination of protocol, host, and port.

### Q46. Why do we use [`app.use(cors())`](src/app.js:9)?
We use [`app.use(cors())`](src/app.js:9) to allow frontend applications running on a different origin to call the backend.

### Q47. What have you built till now?
You have built a production-style MongoDB-backed Express backend with users, user-owned todos, nested routes, controllers, route files, database connection setup, Mongoose models, top-level await, and frontend-ready CORS support.