"use server"

import ProductModel from "@/lib/models/product.model";
import { Product } from "@/lib/types/product";
import { connectToDb } from "@/lib/utils/connectDB";

export const getProduct = async (productId: string) => {
    await connectToDb();

    const productData = await ProductModel.findById(productId);
    if (!productData) return { message: "404" };

    const formattedProductData: Product = {
        id: productData._id.toString(),
        name: productData.name,
        description: productData.description,
        price: productData.price,
        stock: productData.stock,
        category: productData.category,
        images: productData.images,
        tags: productData.tags || [],
        isFeatured: productData.isFeatured || false,
        createdAt: new Date(productData.createdAt).toISOString(),
        updatedAt: new Date(productData.updatedAt).toISOString(),
    };

    return formattedProductData;
};
