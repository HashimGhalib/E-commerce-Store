import express, { Request, Response, NextFunction } from "express";
import helmet from "helmet";
import morgan from "morgan";
import corsConfig from "./config/corsConfig";
import connectDB from "./config/db";

import productRoutes from "./routes/product.routes";
import categoryRoutes from "./routes/category.routes";
import reviewRoutes from "./routes/review.routes";
import authRoutes from "./routes/auth.routes";

import { ApiError } from "./utils/ApiError";
import { errorHandler } from "./middlewares/error.middleware";
import cookieParser from "cookie-parser";


const app = express();


//Adds secure HTTP headers (for example, X-Content-Type-Options, X-Frame-Options) to improve application security.
app.use(helmet());

//Enable CORS requests
app.use(corsConfig());

//Logs incoming HTTP requests, making development and debugging easier.
app.use(morgan("dev"));

//body parser
app.use(express.json()); // Parses JSON request bodies.
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded form data.
app.use(cookieParser());

// Connect to MongoDB before processing API requests.
app.use(async (_req: Request, _res: Response, next: NextFunction) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

// Register API Endpoints
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/auth", authRoutes);

// 1. Unmatched Route Handler (404)
app.use((req: Request, _res: Response, next: NextFunction) => {
    next(new ApiError(404, `Cannot ${req.method} ${req.originalUrl} - Route not found`));
});

// 2. Centralized Global Error Middleware (Must be registered LAST)
app.use(errorHandler);

export default app;
