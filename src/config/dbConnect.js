import mongoose from "mongoose";

import dotenv from "dotenv";
dotenv.config();

console.log(process.env.MONGO_URL);

mongoose.connect(process.env.MONGO_URL);

const db = mongoose.connection;

db.on("error", console.log.bind(console, "connection error"));
db.once("open", () => {
  console.log("Connected to MongoDB");
});

export default db;
