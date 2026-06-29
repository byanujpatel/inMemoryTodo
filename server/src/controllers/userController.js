// import { users } from "../data/store.js";
import User from "../models/User.js"

export const createUser = async (req,res)=>{
    const {name,email} = req.body

    if(!name || !email){
        return res.status(400).json({
            success:false,
            message:"Name and email are required"
        })
    }

    // const newUser = {
    //     id:Date.now().toString(),
    //     name,
    //     email
    // }

    // users.push(newUser)

    // MongoDB version with async await
    const newUser = await User.create({
        name,email
    })

    return res.status(201).json({
        success:true,
        user:newUser
    })
}

export const getUsers = async(req,res)=>{
    const users = await User.find()

    return res.status(200).json({
        success:true,
        users
    })
}