import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI as string);
  console.log("Connected");
  const db = mongoose.connection.db;
  if (!db) {
      console.log("no db");
      return;
  }
  const result = await db.collection("products").deleteMany({ name: "Luxury Velvet Sofa" });
  console.log("Deleted:", result.deletedCount);
  process.exit(0);
};
run();
