"use client";

import { useActionState, useState } from "react";
import { Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";
import type { ProductFormState } from "@/lib/actions/products";

export default function ProductForm({
  action,
  product,
}: {
  action: (state: ProductFormState, formData: FormData) => Promise<ProductFormState>;
  product?: Product;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  const [name, setName] = useState(product?.name ?? "");
  const [category, setCategory] = useState(product?.category ?? "");
  const [fabric, setFabric] = useState(product?.fabric ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [generating, setGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const generateDescription = async () => {
    if (!name.trim()) {
      setAiError("Add a product name first.");
      return;
    }
    setAiError(null);
    setGenerating(true);
    try {
      const res = await fetch("/api/ai-describe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, category, fabric }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error ?? "Could not generate a description.");
        return;
      }
      setDescription(data.description);
    } catch {
      setAiError("Could not generate a description. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div>
        <label className="block text-sm mb-1.5">Product name *</label>
        <input
          name="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-black/20 px-4 py-2.5"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-sm">Description</label>
          <button
            type="button"
            onClick={generateDescription}
            disabled={generating}
            className="flex items-center gap-1.5 text-xs text-[var(--color-maroon)] hover:text-[var(--color-maroon-dark)] disabled:opacity-50"
          >
            <Sparkles size={13} />
            {generating ? "Writing…" : "Generate with AI"}
          </button>
        </div>
        <textarea
          name="description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-black/20 px-4 py-2.5"
        />
        {aiError && <p className="text-xs text-[var(--color-maroon)] mt-1">{aiError}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1.5">Category *</label>
          <select
            name="category"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-black/20 px-4 py-2.5 bg-white"
          >
            <option value="">Select…</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1.5">Fabric</label>
          <input
            name="fabric"
            value={fabric}
            onChange={(e) => setFabric(e.target.value)}
            className="w-full border border-black/20 px-4 py-2.5"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm mb-1.5">Price (₹) *</label>
          <input
            name="price"
            type="number"
            step="1"
            required
            defaultValue={product ? product.price / 100 : ""}
            className="w-full border border-black/20 px-4 py-2.5"
          />
        </div>
        <div>
          <label className="block text-sm mb-1.5">Compare-at price (₹)</label>
          <input
            name="compare_at_price"
            type="number"
            step="1"
            defaultValue={product?.compare_at_price ? product.compare_at_price / 100 : ""}
            className="w-full border border-black/20 px-4 py-2.5"
          />
        </div>
        <div>
          <label className="block text-sm mb-1.5">Stock *</label>
          <input
            name="stock"
            type="number"
            required
            defaultValue={product?.stock ?? 0}
            className="w-full border border-black/20 px-4 py-2.5"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm mb-1.5">Image URLs (comma-separated)</label>
        <input
          name="images"
          defaultValue={product?.images?.join(", ") ?? ""}
          placeholder="https://…, https://…"
          className="w-full border border-black/20 px-4 py-2.5"
        />
        <p className="text-xs text-black/40 mt-1">
          Upload photos to Supabase Storage and paste the public URLs here.
        </p>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="is_featured" defaultChecked={product?.is_featured} />
        Feature on homepage
      </label>

      {state.error && <p className="text-sm text-[var(--color-maroon)]">{state.error}</p>}

      <button
        disabled={pending}
        className="bg-[var(--color-maroon)] text-white px-6 py-3 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)] disabled:opacity-50"
      >
        {pending ? "Saving…" : product ? "Save changes" : "Create product"}
      </button>
    </form>
  );
}
