import {Pool} from "pg"
import dotenv from "dotenv"
dotenv.config()

const pool = new Pool({
     host: process.env.DB_HOST || "localhost",
     port: process.env.PORT ? Number(process.env.PORT) : 5432,
     user: process.env.DB_USER || "root",
     password: process.env.DB_PASSWORD || "password",
     database: process.env.DB_NAME || "bookhub_auth",
});

export default pool;