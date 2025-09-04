import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()
console.log(process.env.MONGO_URI)

// export const connectDb = async () => {
//     if (!process.env.MONGO_URI) {
//         console.error("❌ MONGO_URI is not defined in environment variables");
//         process.exit(1); // Stop the server
//     }

//     try {
//         const conn = await mongoose.connect(process.env.MONGO_URI);

//         console.log(`✅ Database connected`);
//     } catch (error) {
//         console.error("❌ Error connecting to database:", error.message);
//         process.exit(1); // Exit on DB connection failure
//     }
// };



import mongoose from "mongoose";

let cached = global.mongoose; // global storage for the db

if (!cached) cached = global.mongoose = { conn: null, promise: null };

export async function connectDb() {
  if (cached.conn) return cached.conn;          // reuse kitchen if db
  if (!cached.promise) cached.promise = mongoose.connect(process.env.MONGO_URI); // set up db
  cached.conn = await cached.promise;          // wait until db is ready
  return cached.conn;                          // return the db for connection
}
