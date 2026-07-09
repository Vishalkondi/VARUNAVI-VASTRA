import Link from "next/link";
import Image from "next/image";
import { getAllProducts } from "@/lib/data/products";
import { formatINR } from "@/lib/types";
import DeleteProductButton from "@/components/DeleteProductButton";

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Products</h1>
        <Link
          href="/admin/products/new"
          className="bg-[var(--color-maroon)] text-white px-5 py-2.5 text-sm tracking-wide hover:bg-[var(--color-maroon-dark)]"
        >
          + New Product
        </Link>
      </div>

      <div className="border border-black/10 overflow-x-auto">
        <div className="min-w-[560px]">
          <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-4 py-3 text-xs uppercase tracking-widest text-black/40 border-b border-black/10">
            <span>Image</span>
            <span>Name</span>
            <span>Price</span>
            <span>Stock</span>
            <span>Actions</span>
          </div>
          {products.map((p) => (
            <div
              key={p.id}
              className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-4 py-3 items-center border-b border-black/5 last:border-0"
            >
              <div className="relative w-12 h-16 bg-[var(--color-cream-card)]">
                <Image src={p.images[0]} alt={p.name} fill className="object-cover" />
              </div>
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-xs text-black/40">{p.category}</p>
              </div>
              <span className="text-sm">{formatINR(p.price)}</span>
              <span className={`text-sm ${p.stock <= 5 ? "text-[var(--color-maroon)]" : ""}`}>
                {p.stock}
              </span>
              <div className="flex gap-3 text-sm">
                <Link href={`/admin/products/${p.id}/edit`} className="underline underline-offset-4">
                  Edit
                </Link>
                <DeleteProductButton productId={p.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
