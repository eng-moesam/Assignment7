import { ObjectId } from "mongodb";
import { LogCollection } from "../../DB/Models/log.Models.js"
import { BooksCollection } from "../../DB/Models/Books.Models.js";


export const logInsert=async (bodyData) => {
   const bookId = new ObjectId(bodyData.book_id);
   const action = bodyData.action

    const bookExists = await BooksCollection.findOne({ _id: bookId });


    if (!bookExists) {

        throw new Error("Cannot create log: Book not found with this ID");
        
    }
      
    const result =await LogCollection.insertOne({
        book_id:bookId,
        action: bodyData.action
    })
    return result;
    
}
