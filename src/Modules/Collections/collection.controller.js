import express from "express"
import { createIndexs, createLogsCollection, insertauthor, setupBook } from "./collection.service.js";


const collectionRouter= express.Router()

collectionRouter.post("/books",async(req,res,next)=>{

    await setupBook
    try{
    return res.status(201).json({ ok: 1, message: "Collection setup checks done" })
    }
    catch(error){
        next(error)
    }
})
collectionRouter.post("/authors", async(req,res,next)=>{

  const  bodyData=req.body;

    const result = await insertauthor(bodyData)
    try{
        return res.status(201).json({msg:"created",result})
    }catch(error){
        next(error)

    }

})
collectionRouter.post("/logs/capped",async (req,res,next) => {

       await createLogsCollection

     try{
        return res.status(201).json({ ok: 1, message: "Capped log collection created successfully" })
    }catch(error){
        next(error)

    }

    
})
collectionRouter.post("/books/index",async(req,res,next)=>{

    await createIndexs()
    try{
    return res.status(201).json({ ok: 1, message: "Index created successfully" })
    }
    catch(error){
        next(error)
    }
})

export default collectionRouter;