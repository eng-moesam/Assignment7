import express from "express"



const autorRouter= express.Router()

autorRouter.post("/",async(req,res,next)=>{
        return res.send("create")
})



export default autorRouter;