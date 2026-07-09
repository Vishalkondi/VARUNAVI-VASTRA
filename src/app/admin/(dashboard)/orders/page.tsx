import { createClient } from "@/lib/supabase/server";
import { formatINR } from "@/lib/types";
import type { Order } from "@/lib/types";
import OrderStatusSelect from "@/components/OrderStatusSelect";

export default async function AdminOrdersPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
  const orders = (data ?? []) as Order[];

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Orders</h1>

      {orders.length === 0 ? (
        <p className="text-sm text-black/50 border border-black/10 p-6">
          No orders yet. Orders placed at checkout will appear here.
        </p>
      ) : (
        <div className="border border-black/10 divide-y divide-black/10">
          {orders.map((o) => (
            <div key={o.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <p className="font-medium">{o.user_email}</p>
                  <p className="text-xs text-black/40">
                    {new Date(o.created_at).toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold">{formatINR(o.total)}</span>
                  <OrderStatusSelect orderId={o.id} status={o.status} />
                </div>
              </div>
              <div className="text-sm text-black/60 space-y-1">
                {o.items.map((item, i) => (
                  <p key={i}>
                    {item.name} × {item.quantity}
                  </p>
                ))}
              </div>
              <p className="text-xs text-black/40 mt-2">
                Ship to: {o.address.full_name}, {o.address.line1}, {o.address.city}, {o.address.state} —{" "}
                {o.address.pincode} · {o.address.phone}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
