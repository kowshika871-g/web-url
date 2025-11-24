import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as dotenv from 'dotenv';

dotenv.config();


const pool = new Pool({
 // connectionString: "postgres://postgres:Kowshi123@@localhost:5432/crudone?schema=public",
 user: process.env.PG_USER,
 host: process.env.PG_HOST,
 database: process.env.PG_DATABASE,
 password: process.env.PG_PASSWORD,
 port: parseInt(process.env.PG_PORT || '5432', 10),
});

pool.connect().then(()=>{
    console.log("DB connected")
})
.catch(()=>{
    console.log("DB connection failed")
})
export const db = drizzle(pool);




// Function to create the table manually using raw SQL
