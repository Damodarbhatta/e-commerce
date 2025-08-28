import { getProduct } from "@/lib/actions/product/getProduct";

interface ProductPageProps {
  params: { id: string };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.id);
  console.log("Product details", product)

  // Narrowing check
  if (!product || "message" in product) {
    return <div className="p-6 text-center text-red-500">Product not found</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="mb-4">{product.description}</p>
      <p className="text-xl font-semibold mb-2">Price: ${product.price}</p>
      <p className="mb-2">Stock: {product.stock}</p>
      <p className="mb-2">Category: {product.category}</p>

      {product.images && product.images.length > 0 && (
        <div className="grid grid-cols-2 gap-4 mt-4">
          {product.images.map((img: string, idx: number) => (
            <img
              key={idx}
              src={img}
              alt={product.name}
              className="w-full h-64 object-cover rounded"
            />
          ))}
        </div>
      )}
    </div>
  );
}
