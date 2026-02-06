import express from "express"
import { aggregate1Service, aggregate2Service, aggregate3Service, aggregate4Service, deleteByYear, excludeGenresService, findBygenres, findByRange, findBytitle, insertBook, insertManyBooks, searchTypeInit, skipLimitSortService, updateBook } from "./book.service.js"



const bookRouter= express.Router()

bookRouter.post("/",async(req,res,next)=>{
        const bodyData= req.body

      const result=  await insertBook(bodyData);
       try{
           return res.status(201).json({result})
       }catch(error){
        next(error)
       }
  
})

bookRouter.post("/batch",async(req,res,next)=>{
        const bodyData= req.body
         const result = await insertManyBooks(bodyData)
         try{
           return res.status(201).json({result})
       }catch(error){
        next(error)
       }
})

bookRouter.patch("/:titleName",async(req,res,next)=>{

  const {titleName} = req.params

  const result = await updateBook(titleName);

  try{
    return res.status(201).json({result})
  }
  catch(error){
    next(error)
  }
  

})

bookRouter.get("/title",async (req,res,next) => {

    const {title}= req.query
   const result= await findBytitle(title)
    try{
      return res.status(200).json({result})

    }catch(error){
      next(error)
    }
  
})
bookRouter.get("/year",async (req,res,next) => {

  const{from,to}=req.query
  const result = await findByRange(from,to)
  try{
      return res.status(200).json({result})

    }catch(error){
      next(error)
    }

  
})

bookRouter.get("/genre",async (req,res,next) => {

  const{genre}=req.query
  const result =await findBygenres(genre)
   try{
      return res.status(200).json({result})

    }catch(error){
      next(error)
    }

  
})

bookRouter.get("/skip-limit-sort",async (req,res,next) => {
  const result =await skipLimitSortService()
  try{
    return res.status(200).json({result})
  }
  catch(error){
    next(error)
  }
})

bookRouter.get("/search-type-init",async (req,res,next) => {
  const result =await searchTypeInit()
  try{
    return res.status(200).json({result})
  }
  catch(error){
    next(error)
  }
})
bookRouter.get("/exclude-genres",async (req,res,next) => {
  const result = await excludeGenresService()
   try{
    return res.status(200).json({result})
  }
  catch(error){
    next(error)
  }
  
})
bookRouter.delete("/before-year",async (req,res,next) => {

     const {year} = req.query;

     
     try{
       const result = await deleteByYear(year)

    return res.status(200).json({result})
  }
  catch(error){
    next(error)
  }
  
})


bookRouter.get("/aggregate1",async (req,res,next) => {

  try{
    const result = await aggregate1Service()
   return res.status(200).json({result})
  }
  catch(error){
    next(error)
  }
  
})
bookRouter.get("/aggregate2",async (req,res,next) => {

  try{
    const result = await aggregate2Service()
   return res.status(200).json({result})
  }
  catch(error){
    next(error)
  }
  
})
bookRouter.get("/aggregate3",async (req,res,next) => {

  try{
    const result = await aggregate3Service()
   return res.status(200).json({result})
  }
  catch(error){
    next(error)
  }
  
})
bookRouter.get("/aggregate4",async (req,res,next) => {

  try{
    const result = await aggregate4Service()
   return res.status(200).json({result})
  }
  catch(error){
    next(error)
  }
  
})
export default bookRouter;