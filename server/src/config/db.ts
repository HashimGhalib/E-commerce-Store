
import mongoose from "mongoose";
import env from "./env";

let connectionPromise: Promise<typeof mongoose> | null = null;

const connectDB = async (): Promise<void> => {
    // Return immediately if already connected.
    if (mongoose.connection.readyState === 1) {
        return;
    }

    // Reuse an existing connection attempt.
    if (!connectionPromise) {
        const { MONGODB_URI } = env();

        connectionPromise = mongoose
            .connect(MONGODB_URI)
            .catch((error: unknown) => {
                connectionPromise = null;
                throw error;
            });
    }

    await connectionPromise;
    console.log("MongoDB Connected Successfully");
};

export default connectDB;
