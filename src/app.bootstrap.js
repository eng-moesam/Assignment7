import express from "express"
import { PORT ,NODE_ENV} from "../config/config.service.js";
import { connectDB } from "./DB/connection.js";
import collectionRouter from "./Modules/Collections/collection.controller.js";
import autorRouter from "./Modules/Author/author.controller.js";
import logRouter from "./Modules/Log/log.controller.js";
import bookRouter from "./Modules/Book/book.controller.js";


async function bootstrap(){
const app =express()
const port = PORT;

await connectDB();

app.use(express.json())

app.use("/collection",collectionRouter)
app.use("/author",autorRouter)
app.use("/logs",logRouter)
app.use("/books",bookRouter)





app.use((error,req,res,next)=>{
    return NODE_ENV =="dev"? 
    res.status(error.cause?.statuscode ?? 500).json({mesgErr:error.message,error,stack:error.stack})
    : res.status(error.cause?.statuscode ?? 500).json({mesgErr:error.message})  
})

app.listen(port,()=>{
    console.log(`sever is running ${port}`);
})
   
}
export default bootstrap;
