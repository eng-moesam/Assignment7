import dotenv from "dotenv"
import path from 'path';
export const NODE_ENV=process.env.NODE_ENV

const envpath={
    dev: path.resolve("./config/.env.dev"),
    prod:path.resolve("./config/.env.prod")
}

dotenv.config({path:envpath[NODE_ENV || "dev"]})

export const PORT =process.env.port || 3000;
export const MONGODB_URL =process.env.MONGODB_URL || "";
export const DB_NAME =process.env.DB_NAME||"" ;