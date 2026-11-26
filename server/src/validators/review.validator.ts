
import { z } from "zod";

// ==========================================
// 3. REVIEW SCHEMA
// ==========================================

export const createReviewSchema = z.object({
    product: z.string().min(1, "Product ID is required"),

    user: z.string().min(1, "User ID is required"),

    rating: z
        .number()
        .int()
        .min(1, "Rating must be at least 1")
        .max(5, "Rating cannot exceed 5"),

    comment: z
        .string()
        .min(3, "Comment must be at least 3 characters")
        .trim(),
});

export type CreateReviewInput = z.infer<
    typeof createReviewSchema
>;