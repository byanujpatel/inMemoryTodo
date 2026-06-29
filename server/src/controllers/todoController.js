// import {users,todos} from "../data/store.js"
import Todo from "../models/Todo.js"
import User from "../models/User.js"

export const createTodoForUser = async(req,res)=>{
    const {userId} = req.params
    const {title}= req.body

    // const user = users.find((u)=>u.id === userId)
    const user = await User.findById(userId)

    if(!user){
        return res.status(404).json({
            success:false,
            message:"User not found"
        })
    }

    if(!title){
        return res.status(400).json({
            success: false,
            message: "Title is required"
        })
    }

    // const newTodo = {
    //     id:Date.now().toString(),
    //     userId,
    //     title,
    //     completed:false
    // }

    // todos.push(newTodo)

    const newTodo = await Todo.create({
        userId,title,completed:false
    })

    return res.status(201).json({
        success:true,
        todo:newTodo
    })
}

export const getTodosForUser = async(req,res)=>{
    const {userId} = req.params

    // const user = users.find((u)=>u.id=== userId)
    const user = await User.findById(userId)

    if(!user){
        return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }

    // const userTodos = todos.filter((todo)=>todo.userId === userId)
    const userTodos = await Todo.find({userId})

    return res.status(200).json({
        success: true,
        todos: userTodos
    })
}

export const getSingleTodoForUser = async(req,res)=>{
    const {userId,todoId} = req.params

    // const user = users.find((u)=>u.id === userId)
    const user = await User.findById(userId)

    if(!user){
        return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }

    // const todo = todos.find((t)=>t.id=== todoId && t.userId === userId)
    const todo = await Todo.findOne({_id:todoId,userId})

    if(!todo){
         return res.status(404).json({
            success: false,
            message: "Todo not found"
        })
    }

    return res.status(200).json({
        success:true,
        todo
    })
}

export const updateTodoForUser = async(req,res)=>{
    const {userId,todoId} = req.params
    const {title,completed} = req.body

    // const user = users.find((u)=>u.id === userId)
    const user = await User.findById(userId)

    if(!user){
        return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }

    // const todo = todos.find((t)=>t.id=== todoId && t.userId === userId)
    const todo = await Todo.findOne({_id:todoId,userId})

    if(!todo){
         return res.status(404).json({
            success: false,
            message: "Todo not found"
        })
    }

    if(title!==undefined){
        todo.title = title
    }
    if(completed!==undefined){
        todo.completed=completed
    }

    await todo.save()

    return res.status(200).json({
        success:true,
        todo
    })
}

export const deleteTodoForUser = async(req,res)=>{
    const {userId,todoId} = req.params

    // const user = users.find((u)=>u.id===userId)
    const user = await User.findById(userId)

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }

    // const todoIndex = todos.findIndex((t)=>t.id===todoId && t.userId===userId)

    // if(todoIndex===-1){
    //     return res.status(404).json({
    //         success: false,
    //         message: "Todo not found"
    //     })
    // }

    // todos.splice(todoIndex,1)

    const deletedTodo = await Todo.findOneAndDelete({_id:todoId,userId})

    if(!deletedTodo){
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        })
    }


    return res.status(200).json({
        success:true,
        message:"Todo Deleted Successfully"
    })

}