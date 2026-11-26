
import { z } from "zod";
import { Types } from "mongoose";

// ==========================================
// 1. CATEGORY SCHEMA
// ==========================================

export const createCategorySchema = z.object({
    name: z.string().min(1, "Category name is required").trim(),

    slug: z.string().min(1, "Slug is required").trim().toLowerCase().optional(),

    description: z.string().trim().optional(),

    parent: z
        .string()
        .refine(
            (value) => Types.ObjectId.isValid(value),
            "Invalid parent category ID"
        )
        .nullable()
        .optional(),
});

export type CreateCategoryInput = z.infer<
    typeof createCategorySchema
>;

