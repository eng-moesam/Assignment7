import { db } from "../../DB/connection.js"
import authorCollection from "../../DB/Models/author.Models.js"
import { BooksCreateCollection, BooksCollection } from "../../DB/Models/Books.Models.js"
import { createlogCollection } from "../../DB/Models/log.Models.js"


export const setupBook = async () => {

  const create = await BooksCreateCollection()
  if (!create) {
    throw new Error("Error setting up the collection")
  }
  return create;
}



export const insertauthor = async (bodyData) => {


  const result = await authorCollection.insertOne(bodyData)

  return result


}

export const createLogsCollection = async () => {

     const create = await createlogCollection()
     return create;
}





export const createIndexs = async () => {
  return await BooksCollection.createIndex({ title: 1 });
}

