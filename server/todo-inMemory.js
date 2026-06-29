import express from "express"

const app = express()
const PORT = 3000

// Middleware
app.use(express.json())

const todos = []

// Read / GET Todos
app.get("/",(req,res)=>{
    res.status(200).json({success:true,todos})
})


// Fetch Single Todo / Single Todo
app.get("/todos/:id",(req,res)=>{
    const {id} = req.params

    const todo = todos.find((t)=>t.id===id)
    if(!todo){
        return res.status(404).json({success:false,message:"Todo not found"})
    }
    return res.status(200).json({success:true,todo})
})

// Create / POST Todos
app.post("/todos",(req,res)=>{
    const {title}= req.body

    if(!title){
        return res.status(400).json({success:false,message:"Title is required"})
    }

    const newTodo = {
        id:Date.now().toString(),
        title:title,
        completed:false
    }

    todos.push(newTodo)

    return res.status(201).json({success:true,todo:newTodo})
})

// Update / PUT Todos
app.put("/todos/:id",(req,res)=>{
    const {id}= req.params
    const {title,completed} = req.body

    const todo = todos.find((t)=>t.id===id)
    if(!todo){
        return res.status(404).json({success:false,message:"Todo not found"})
    }

    if(title !== undefined){
        todo.title =title
    }

    if(completed!==undefined){
        todo.completed=completed
    }

   return res.status(200).json({success:true,todo})
})

// Delete / DELETE Todo
app.delete("/todos/:id",(req,res)=>{
    const {id} = req.params
    const todoIndex = todos.findIndex((t)=>t.id===id)

    if(todoIndex === -1){
        return res.status(404).json({success:false,message:"Todo not found"})
    }

    todos.splice(todoIndex,1)
    return res.status(200).json({success:true,message:"Todo Deleted"})
})

app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`)
})