"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useCartStore } from "@/lib/store/cart-store";
import { formatINR } from "@/lib/types";
import type { Address } from "@/lib/types";
import { useMounted } from "@/lib/use-mounted";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

const emptyAddress: Address = {
  full_name: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const mounted = useMounted();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const clear = useCartStore((s) => s.clear);

  const [email, setEmail] = useState("");
  const [address, setAddress] = useState<Address>(emptyAddress);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shipping = subtotal > 199900 ? 0 : 9900;
  const total = subtotal + shipping;

  const handlePay = async () => {
    setError(null);
    if (!email || Object.values(address).some((v, i) => !v && i !== 1 /* line2 optional */)) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);

    try {
      const orderItems = items.map((i) => ({
        product_id: i.product.id,
        name: i.product.name,
        image: i.product.images[0],
        price: i.product.price,
        quantity: i.quantity,
      }));

      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: orderItems, address, user_email: email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "Varunavi Vastra",
        description: "Order payment",
        order_id: data.razorpayOrderId,
        prefill: { name: address.full_name, email, contact: address.phone },
        theme: { color: "#6B0F1A" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, orderId: data.orderId }),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok && verifyData.success) {
            clear();
            router.push(`/order-confirmation/${data.orderId ?? data.razorpayOrderId}`);
          } else {
            setError("Payment could not be verified. Please contact support.");
          }
        },
        modal: { ondismiss: () => setLoading(false) },
      });
      rzp.open();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">Your bag is empty</h1>
        <p className="text-black/60">Add something beautiful before checking out.</p>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="mx-auto max-w-5xl px-5 md:px-8 py-14">
        <h1 className="font-display text-3xl mb-10">Checkout</h1>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-6">
            <div>
              <label className="block text-sm mb-1.5">Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-black/20 px-4 py-2.5 bg-white"
                placeholder="you@example.com"
              />
            </div>

            <h2 className="font-display text-xl pt-4">Shipping Address</h2>
            <div className="grid grid-cols-2 gap-4">
              <input
                className="col-span-2 border border-black/20 px-4 py-2.5"
                placeholder="Full name *"
                value={address.full_name}
                onChange={(e) => setAddress({ ...address, full_name: e.target.value })}
              />
              <input
                className="col-span-2 border border-black/20 px-4 py-2.5"
                placeholder="Phone number *"
                value={address.phone}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
              />
              <input
                className="col-span-2 border border-black/20 px-4 py-2.5"
                placeholder="Address line 1 *"
                value={address.line1}
                onChange={(e) => setAddress({ ...address, line1: e.target.value })}
              />
              <input
                className="col-span-2 border border-black/20 px-4 py-2.5"
                placeholder="Address line 2 (optional)"
                value={address.line2}
                onChange={(e) => setAddress({ ...address, line2: e.target.value })}
              />
              <input
                className="border border-black/20 px-4 py-2.5"
                placeholder="City *"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
              />
              <input
                className="border border-black/20 px-4 py-2.5"
                placeholder="State *"
                value={address.state}
                onChange={(e) => setAddress({ ...address, state: e.target.value })}
              />
              <input
                className="col-span-2 border border-black/20 px-4 py-2.5"
                placeholder="Pincode *"
                value={address.pincode}
                onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
              />
            </div>

            {error && <p className="text-sm text-[var(--color-maroon)]">{error}</p>}
          </div>

          <div className="border border-black/10 p-6 h-fit sticky top-28">
            <h2 className="font-display text-xl mb-5">Order Summary</h2>
            {items.map((i) => (
              <div key={i.product.id} className="flex justify-between text-sm mb-2">
                <span className="text-black/70">
                  {i.product.name} × {i.quantity}
                </span>
                <span>{formatINR(i.product.price * i.quantity)}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm mt-4 pt-4 border-t border-black/10">
              <span className="text-black/60">Shipping</span>
              <span>{shipping === 0 ? "Free" : formatINR(shipping)}</span>
            </div>
            <div className="flex justify-between font-semibold text-base border-t border-black/10 pt-4 mt-2 mb-6">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
            <button
              onClick={handlePay}
              disabled={loading}
              className="w-full bg-[var(--color-maroon)] text-white py-3.5 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)] disabled:opacity-50"
            >
              {loading ? "Processing…" : `Pay ${formatINR(total)}`}
            </button>
            <p className="text-xs text-black/40 mt-3 text-center">
              Secured by Razorpay. Cards, UPI, netbanking & wallets accepted.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
