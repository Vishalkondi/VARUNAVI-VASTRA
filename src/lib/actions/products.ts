"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ProductFormState = { error?: string };

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createProduct(_: ProductFormState, formData: FormData): Promise<ProductFormState> {
  const supabase = await createClient();

  const name = String(formData.get("name") ?? "").trim();
  const priceRupees = Number(formData.get("price") ?? 0);
  const compareRupees = Number(formData.get("compare_at_price") ?? 0);
  const imagesRaw = String(formData.get("images") ?? "");

  if (!name || !priceRupees) {
    return { error: "Name and price are required." };
  }

  const { error } = await supabase.from("products").insert({
    slug: slugify(name),
    name,
    description: String(formData.get("description") ?? ""),
    category: String(formData.get("category") ?? ""),
    fabric: String(formData.get("fabric") ?? ""),
    price: Math.round(priceRupees * 100),
    compare_at_price: compareRupees ? Math.round(compareRupees * 100) : null,
    stock: Number(formData.get("stock") ?? 0),
    images: imagesRaw.split(",").map((s) => s.trim()).filter(Boolean),
    is_featured: formData.get("is_featured") === "on",
  });

  if (error) return { error: error.message };

  revalidatePath("/admin/products");
  revalidatePath("/products");
  redirect("/admin/products");
}

export async function updateProduct(
  id: string,
  _: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const supabase = await createClient();

  const name = String(formData.get("name") ?? "").trim();
  const priceRupees = Number(formData.get("price") ?? 0);
  const compareRupees = Number(formData.get("compare_at_price") ?? 0);
  const imagesRaw = String(formData.get("images") ?? "");

  const { error } = await supabase
    .from("products")
    .update({
      name,
      description: String(formData.get("description") ?? ""),
      category: String(formData.get("category") ?? ""),
      fabric: String(formData.get("fabric") ?? ""),
      price: Math.round(priceRupees * 100),
      compare_at_price: compareRupees ? Math.round(compareRupees * 100) : null,
      stock: Number(formData.get("stock") ?? 0),
      images: imagesRaw.split(",").map((s) => s.trim()).filter(Boolean),
      is_featured: formData.get("is_featured") === "on",
    })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/admin/products");
  revalidatePath("/products");
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  await supabase.from("products").delete().eq("id", id);
  revalidatePath("/admin/products");
  revalidatePath("/products");
}
