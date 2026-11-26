
import { z } from "zod";
import { Types } from "mongoose";

// ==========================================
// 2. PRODUCT & VARIANT SCHEMAS
// ==========================================

export const productVariantSchema = z.object({
    name: z.string().min(1, "Variant name is required").trim(),

    value: z
        .array(z.string().min(1).trim())
        .min(1, "At least one variant value option is required"),

    stock: z.number().int().min(0).default(0),
});

export const createProductSchema = z.object({
    name: z.string().min(1, "Product name is required").trim(),

    slug: z.string().min(1).trim().toLowerCase().optional(),

    description: z
        .string()
        .min(10, "Description must be at least 10 characters long")
        .trim(),

    price: z.number().positive("Price must be greater than 0"),

    image: z
        .array(z.string().url("Must be a valid image URL"))
        .min(1, "At least one image is required"),

    category: z
        .string()
        .refine(
            (value) => Types.ObjectId.isValid(value),
            "Invalid category ID"
        ),

    stock: z.number().int().min(0).default(0),

    variants: z.array(productVariantSchema).optional(),
});

export type CreateProductInput = z.infer<
    typeof createProductSchema
>;
