import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Product name must be at least 2 characters long"),
  description: z.string().min(10, "Description must be at least 10 characters long"),
  price: z.number().min(0, "Price must be a positive number"),
  stock: z.number().int().min(0, "Stock cannot be negative"),
  category: z.string().min(2, "Category is required"),
  images: z.array(z.string().url("Invalid image URL")).optional(),
});

export type ProductForm = z.infer<typeof productSchema>;
