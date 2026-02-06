 import { MongoClient } from 'mongodb'
import { DB_NAME, MONGODB_URL } from '../../config/config.service.js';


export const client = new MongoClient(MONGODB_URL);


export const db = client.db(DB_NAME);

export async function connectDB() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Failed to connect to MongoDB", error);
    throw error;
  }}
// export async function conectDb() {
//   // Use connect method to connect to the server
//   await client.connect();
//   console.log('Connected successfully to server');

//   const collection = db.collection('documents');

//   // the following code examples can be pasted here...

//   return 'done.';
// }