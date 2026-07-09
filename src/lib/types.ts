export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  category: string;
  fabric: string | null;
  price: number; // in paise (INR minor unit)
  compare_at_price: number | null;
  stock: number;
  images: string[];
  is_featured: boolean;
  created_at: string;
};

export type Address = {
  full_name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
};

export type OrderItem = {
  product_id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: string;
  user_email: string;
  items: OrderItem[];
  address: Address;
  subtotal: number;
  shipping: number;
  total: number;
  status: "pending" | "paid" | "packed" | "shipped" | "delivered" | "cancelled";
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  created_at: string;
};

export type CartItem = {
  product: Pick<Product, "id" | "slug" | "name" | "price" | "images" | "stock">;
  quantity: number;
};

export type Review = {
  id: string;
  product_id: string;
  name: string;
  rating: number;
  comment: string;
  created_at: string;
};

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  occasion: string | null;
  budget: string | null;
  message: string;
  status: "new" | "contacted" | "closed";
  created_at: string;
};

export const CATEGORIES = [
  "Silk Sarees",
  "Kanjeevaram",
  "Banarasi",
  "Cotton Sarees",
  "Designer Sarees",
  "Lehengas",
  "Kurta Sets",
] as const;

export function formatINR(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}
