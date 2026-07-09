"use client";

import { useTransition } from "react";
import { updateOrderStatus } from "@/lib/actions/orders";
import type { Order } from "@/lib/types";

const STATUSES: Order["status"][] = [
  "pending",
  "paid",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

export default function OrderStatusSelect({
  orderId,
  status,
}: {
  orderId: string;
  status: Order["status"];
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      defaultValue={status}
      disabled={isPending}
      onChange={(e) =>
        startTransition(() => updateOrderStatus(orderId, e.target.value as Order["status"]))
      }
      className="border border-black/20 px-2 py-1 text-sm bg-white capitalize disabled:opacity-50"
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
