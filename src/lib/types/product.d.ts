
export interface Product {
    id: string;              // MongoDB _id converted to string
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    images: string[];
    tags: string[];
    isFeatured: boolean;
    createdAt: string;       // ISO date string
    updatedAt: string;       // ISO date string
}


export interface ProductForm {
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    images: string[];  // array of image URLs
    tags?: string[];   // optional keywords
    isFeatured?: boolean;
}