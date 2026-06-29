import express from "express"
import { createTodoForUser,deleteTodoForUser,getSingleTodoForUser,getTodosForUser, updateTodoForUser } from "../controllers/todoController.js"

const router = express.Router()

router.post("/:userId/todos",createTodoForUser)
router.get("/:userId/todos",getTodosForUser)
router.get("/:userId/todos/:todoId",getSingleTodoForUser)
router.put("/:userId/todos/:todoId",updateTodoForUser)
router.delete("/:userId/todos/:todoId",deleteTodoForUser)

export default router