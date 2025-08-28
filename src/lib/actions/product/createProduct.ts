"use server"

import ProductModel from "@/lib/models/product.model";
import { ProductForm } from "@/lib/types/product";
import { connectToDb } from "@/lib/utils/connectDB";
import { revalidatePath } from "next/cache";

interface CreateProductProps {
    productData: ProductForm; // You can define ProductForm type like you did with UserForm
}

export const createProduct = async ({ productData }: CreateProductProps) => {
    await connectToDb();
    try {
        const createdProduct = await ProductModel.create({
            name: productData.name,
            description: productData.description,
            price: productData.price,
            stock: productData.stock,
            category: productData.category,
            images: productData.images,
            tags: productData.tags || [],
            isFeatured: productData.isFeatured || false,
        });

        if (!createdProduct) return { status: "something went wrong" };

        const plainProduct = JSON.parse(JSON.stringify(createdProduct));

        // Revalidate the products page so new product shows up
        revalidatePath("/products");

        return { status: "success", product: plainProduct };
    } catch (error) {
        console.log("Product creation error:", error);
        return { status: "something went wrong" };
    }
};
