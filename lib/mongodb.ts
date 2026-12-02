import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGO_URI as any;

// console.log("MONGODB_URL", MONGODB_URL);

export async function connectDB() {
    try {
        await mongoose.connect(MONGODB_URL);
        console.log("MongoDB Connected");
    } catch (error) {
        console.log(`MongoDB error: ${error}`);
    }
}
