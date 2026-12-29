import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully!");
  } catch (error) {
    console.log("MongoDB connection failed: ", error.message);
    process.exit(1);
  }
};
export default connectDb;
