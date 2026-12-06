import mongoose from "mongoose";

export async function connectDB() {
  try {
    const url = process.env.DATABASE_URL;

    if (mongoose.connection.readyState === 1) {
      console.log("Already connected to database");
      return;
    }

    await mongoose.connect(url);
    console.log("Database connected successfully!");

  } catch (error) {
    console.log("Database connection failed:", error);
    throw error;
  }
}
