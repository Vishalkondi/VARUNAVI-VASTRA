import EnquiryForm from "@/components/EnquiryForm";
import { SITE_INFO } from "@/lib/site-info";

export default function EnquiryPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 md:px-8 py-16">
      <p className="text-[11px] tracking-[0.35em] uppercase text-[var(--color-gold)] mb-2">
        Custom &amp; Bulk Orders
      </p>
      <h1 className="font-display text-4xl mb-4">Send Us an Enquiry</h1>
      <p className="text-black/60 mb-10 max-w-xl">
        Looking for a custom color, a bulk order for a wedding party, or something you couldn&apos;t
        find in our collection? Tell us what you need — since we don&apos;t offer returns or
        exchanges ({SITE_INFO.policy}), we&apos;d rather get it right before it ships.
      </p>
      <EnquiryForm />
    </div>
  );
}
