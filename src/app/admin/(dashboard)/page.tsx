import { createClient } from "@/lib/supabase/server";
import { getAllProducts } from "@/lib/data/products";
import { formatINR } from "@/lib/types";
import type { Order } from "@/lib/types";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const products = await getAllProducts();

  const { data: ordersData } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);
  const orders = (ordersData ?? []) as Order[];

  const { count: orderCount } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true });

  const { count: newEnquiryCount } = await supabase
    .from("enquiries")
    .select("*", { count: "exact", head: true })
    .eq("status", "new");

  const { count: reviewCount } = await supabase
    .from("reviews")
    .select("*", { count: "exact", head: true });

  const { data: revenueRows } = await supabase.from("orders").select("total").eq("status", "paid");
  const revenue = (revenueRows ?? []).reduce((sum: number, r: { total: number }) => sum + r.total, 0);

  const lowStock = products.filter((p) => p.stock <= 5);

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-5 mb-12">
        <div className="border border-black/10 p-5">
          <p className="text-xs uppercase tracking-widest text-black/40 mb-2">Products</p>
          <p className="text-2xl font-display">{products.length}</p>
        </div>
        <div className="border border-black/10 p-5">
          <p className="text-xs uppercase tracking-widest text-black/40 mb-2">Orders</p>
          <p className="text-2xl font-display">{orderCount ?? 0}</p>
        </div>
        <div className="border border-black/10 p-5">
          <p className="text-xs uppercase tracking-widest text-black/40 mb-2">Revenue (paid)</p>
          <p className="text-2xl font-display">{formatINR(revenue)}</p>
        </div>
        <div className="border border-black/10 p-5">
          <p className="text-xs uppercase tracking-widest text-black/40 mb-2">Low stock</p>
          <p className="text-2xl font-display">{lowStock.length}</p>
        </div>
        <div className="border border-black/10 p-5">
          <p className="text-xs uppercase tracking-widest text-black/40 mb-2">New enquiries</p>
          <p className="text-2xl font-display">{newEnquiryCount ?? 0}</p>
        </div>
        <div className="border border-black/10 p-5">
          <p className="text-xs uppercase tracking-widest text-black/40 mb-2">Reviews</p>
          <p className="text-2xl font-display">{reviewCount ?? 0}</p>
        </div>
      </div>

      <h2 className="font-display text-xl mb-4">Recent Orders</h2>
      <div className="border border-black/10 divide-y divide-black/10">
        {orders.length === 0 ? (
          <p className="p-5 text-sm text-black/50">
            No orders yet — orders will appear here once Supabase is connected and the first sale comes in.
          </p>
        ) : (
          orders.map((o) => (
            <div key={o.id} className="p-4 flex justify-between text-sm">
              <span>{o.user_email}</span>
              <span className="capitalize">{o.status}</span>
              <span>{formatINR(o.total)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
