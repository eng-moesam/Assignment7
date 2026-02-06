import express from "express"
import { logInsert } from "./log.service.js"



const logRouter= express.Router()

logRouter.post("/",async(req,res,next)=>{
   
    const bodyData =req.body

    const result = await logInsert(bodyData)
    try{
        return res.status(201).json({result})
    }catch(error){
        next(error)
    }
})



export default logRouter;