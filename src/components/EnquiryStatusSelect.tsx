"use client";

import { useTransition } from "react";
import { updateEnquiryStatus } from "@/lib/actions/enquiry-status";
import type { Enquiry } from "@/lib/types";

const STATUSES: Enquiry["status"][] = ["new", "contacted", "closed"];

export default function EnquiryStatusSelect({ id, status }: { id: string; status: Enquiry["status"] }) {
  const [isPending, startTransition] = useTransition();
  return (
    <select
      defaultValue={status}
      disabled={isPending}
      onChange={(e) => startTransition(() => updateEnquiryStatus(id, e.target.value as Enquiry["status"]))}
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
