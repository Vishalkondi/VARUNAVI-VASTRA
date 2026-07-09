import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Product } from "@/lib/types";

// Placeholder catalog shown out-of-the-box, before Supabase env vars are set
// or the `supabase/schema.sql` seed has been run. Swap for real photography
// and data once the store is connected — see README.md.
//
// Images are self-hosted SVG illustrations in public/images/products/ (an abstract
// pleated-drape motif in the brand palette) — not hotlinked to any third-party photo
// host, so they can never 404 no matter what happens to an external service.
export const PLACEHOLDER_PRODUCTS: Product[] = [
  {
    id: "1", slug: "kanchipuram-maroon-zari",
    name: "Kanchipuram Silk — Maroon Zari Border",
    description: "Handwoven Kanchipuram silk saree with a temple-motif zari border and contrast pallu.",
    category: "Kanjeevaram", fabric: "Pure Mulberry Silk",
    price: 1249900, compare_at_price: 1599900, stock: 6,
    images: ["/images/products/kanjeevaram-maroon.svg"],
    is_featured: true, created_at: new Date().toISOString(),
  },
  {
    id: "2", slug: "banarasi-emerald-gold",
    name: "Banarasi Silk — Emerald & Gold",
    description: "Classic Banarasi weave with an all-over gold booti and a rich emerald base.",
    category: "Banarasi", fabric: "Banarasi Silk",
    price: 989900, compare_at_price: null, stock: 4,
    images: ["/images/products/banarasi-emerald.svg"],
    is_featured: true, created_at: new Date().toISOString(),
  },
  {
    id: "3", slug: "cotton-handloom-indigo",
    name: "Handloom Cotton — Indigo Ikat",
    description: "Breathable handloom cotton with a traditional ikat weave, perfect for daily wear.",
    category: "Cotton Sarees", fabric: "Handloom Cotton",
    price: 259900, compare_at_price: 329900, stock: 12,
    images: ["/images/products/cotton-indigo.svg"],
    is_featured: false, created_at: new Date().toISOString(),
  },
  {
    id: "4", slug: "designer-blush-sequin",
    name: "Designer Georgette — Blush Sequin",
    description: "Contemporary georgette saree with hand-embroidered sequin work, ready to drape.",
    category: "Designer Sarees", fabric: "Georgette",
    price: 459900, compare_at_price: 599900, stock: 8,
    images: ["/images/products/designer-blush.svg"],
    is_featured: true, created_at: new Date().toISOString(),
  },
  {
    id: "5", slug: "bridal-lehenga-crimson",
    name: "Bridal Lehenga — Crimson & Gold",
    description: "Heavy zardozi bridal lehenga with a dupatta and matching blouse.",
    category: "Lehengas", fabric: "Velvet & Silk",
    price: 2899900, compare_at_price: 3499900, stock: 3,
    images: ["/images/products/bridal-lehenga.svg"],
    is_featured: true, created_at: new Date().toISOString(),
  },
  {
    id: "6", slug: "festive-kurta-set-mustard",
    name: "Festive Kurta Set — Mustard Chikankari",
    description: "Chikankari-embroidered kurta set with matching palazzo and dupatta.",
    category: "Kurta Sets", fabric: "Cotton Silk",
    price: 379900, compare_at_price: null, stock: 10,
    images: ["/images/products/kurta-mustard.svg"],
    is_featured: false, created_at: new Date().toISOString(),
  },
];

export async function getAllProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return PLACEHOLDER_PRODUCTS;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return PLACEHOLDER_PRODUCTS;
  return data as Product[];
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.is_featured);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured()) {
    return PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug) ?? null;
  }
  const supabase = await createClient();
  const { data, error } = await supabase.from("products").select("*").eq("slug", slug).single();
  if (error || !data) return null;
  return data as Product;
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const all = await getAllProducts();
  if (category === "All") return all;
  return all.filter((p) => p.category === category);
}
