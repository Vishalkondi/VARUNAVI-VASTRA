import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { createAdminClient } from "@/lib/supabase/server";
import type { Address, OrderItem } from "@/lib/types";

type Body = {
  items: OrderItem[];
  address: Address;
  user_email: string;
};

export async function POST(req: NextRequest) {
  try {
    const { items, address, user_email } = (await req.json()) as Body;

    if (!items?.length || !address || !user_email) {
      return NextResponse.json({ error: "Missing items, address, or email." }, { status: 400 });
    }

    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shipping = subtotal > 199900 ? 0 : 9900;
    const total = subtotal + shipping;

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        { error: "Payments are not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env.local." },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const razorpayOrder = await razorpay.orders.create({
      amount: total, // paise
      currency: "INR",
      receipt: `vv_${Date.now()}`,
    });

    // Persist a "pending" order row via the service-role client (bypasses RLS safely,
    // since only trusted server code runs here).
    let orderId: string | null = null;
    if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createAdminClient();
      const { data, error } = await supabase
        .from("orders")
        .insert({
          user_email,
          items,
          address,
          subtotal,
          shipping,
          total,
          status: "pending",
          razorpay_order_id: razorpayOrder.id,
        })
        .select("id")
        .single();
      if (!error) orderId = data.id;
    }

    return NextResponse.json({
      razorpayOrderId: razorpayOrder.id,
      amount: total,
      currency: "INR",
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not create order." }, { status: 500 });
  }
}
