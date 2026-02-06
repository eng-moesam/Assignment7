import { db } from "../connection.js";


export const createlogCollection = db.createCollection("logs",{capped:true,size:100000})

export const LogCollection=db.collection("logs");
