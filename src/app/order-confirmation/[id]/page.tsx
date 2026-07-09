import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <CheckCircle2 className="mx-auto text-[var(--color-bottle)] mb-6" size={56} strokeWidth={1.5} />
      <h1 className="font-display text-3xl mb-3">Thank you for your order</h1>
      <p className="text-black/60 mb-2">
        Your order has been placed and a confirmation has been sent to your email.
      </p>
      <p className="text-sm text-black/40 mb-10">Order reference: {id}</p>
      <Link
        href="/products"
        className="inline-block bg-[var(--color-maroon)] text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)]"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
