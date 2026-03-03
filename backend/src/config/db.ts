// ...existing code...
import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI as string);
        console.log("MongoDB Connected");
        console.log(`Database: ${conn.connection.name}`);
    } catch (error) {
        console.error("Database connection Failed:", error);
        process.exit(1);
    }
};
// ...existing code...