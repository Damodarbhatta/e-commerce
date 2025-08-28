"use server"

import ProductModel from "@/lib/models/product.model";
import { connectToDb } from "@/lib/utils/connectDB";

export const getProducts = async () => {
    await connectToDb();

    const products = await ProductModel.find({}).sort({ createdAt: -1 });

    return products.map((product) => ({
        id: product._id.toString(),
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        category: product.category,
        images: product.images,
        tags: product.tags || [],
        isFeatured: product.isFeatured || false,
        createdAt: new Date(product.createdAt).toISOString(),
        updatedAt: new Date(product.updatedAt).toISOString(),
    }));
};
