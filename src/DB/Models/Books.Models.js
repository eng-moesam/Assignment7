import { db } from "../connection.js";


export const BooksCreateCollection= db.createCollection("books",{
    validator:{
        $jsonSchema: {
            bsonType: "object",
                    required: ["title"],
                    properties: {
                        title: { bsonType: "string", description: "must be a string and is required" }
                    }
        }
    }
 })
 export const BooksCollection=db.collection("books");

 