"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitEnquiry } from "@/lib/actions/enquiries";
import { SITE_INFO, whatsappLink } from "@/lib/site-info";

const OCCASIONS = ["Wedding", "Festival", "Bulk / Wholesale Order", "Custom Design", "Other"];

export default function EnquiryForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, {});

  if (state.success) {
    return (
      <div className="text-center py-14 px-6 border border-black/10 bg-[var(--color-cream-card)]">
        <CheckCircle2 className="mx-auto text-[var(--color-bottle)] mb-4" size={44} strokeWidth={1.5} />
        <h3 className="font-display text-2xl mb-2">Enquiry received</h3>
        <p className="text-black/60 max-w-sm mx-auto">
          Thank you — our team will get back to you shortly. For a faster reply, message us directly on WhatsApp.
        </p>
        <a
          href={whatsappLink(`Hi ${SITE_INFO.name}, I just submitted an enquiry on your website.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 bg-[#25D366] text-white px-6 py-2.5 text-sm tracking-widest uppercase hover:opacity-90"
        >
          Message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid sm:grid-cols-2 gap-4 max-w-2xl">
      <input
        name="name"
        required
        placeholder="Your name *"
        className="border border-black/20 px-4 py-2.5 bg-white"
      />
      <input
        name="phone"
        required
        placeholder="Phone number *"
        className="border border-black/20 px-4 py-2.5 bg-white"
      />
      <input
        name="email"
        type="email"
        placeholder="Email (optional)"
        className="border border-black/20 px-4 py-2.5 bg-white"
      />
      <select name="occasion" className="border border-black/20 px-4 py-2.5 bg-white text-black/70">
        <option value="">Occasion (optional)</option>
        {OCCASIONS.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <input
        name="budget"
        placeholder="Budget range (optional)"
        className="sm:col-span-2 border border-black/20 px-4 py-2.5 bg-white"
      />
      <textarea
        name="message"
        required
        rows={4}
        placeholder="Tell us what you're looking for — fabric, color, occasion, quantity…  *"
        className="sm:col-span-2 border border-black/20 px-4 py-2.5 bg-white"
      />

      {state.error && <p className="sm:col-span-2 text-sm text-[var(--color-maroon)]">{state.error}</p>}

      <button
        disabled={pending}
        className="sm:col-span-2 bg-[var(--color-maroon)] text-white py-3.5 text-sm tracking-widest uppercase hover:bg-[var(--color-maroon-dark)] disabled:opacity-50"
      >
        {pending ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
