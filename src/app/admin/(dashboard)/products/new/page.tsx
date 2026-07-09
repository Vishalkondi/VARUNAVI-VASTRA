import ProductForm from "@/components/ProductForm";
import { createProduct } from "@/lib/actions/products";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="font-display text-3xl mb-8">New Product</h1>
      <ProductForm action={createProduct} />
    </div>
  );
}
