import { createClient } from "@/lib/supabase/server";
import type { Enquiry } from "@/lib/types";
import { whatsappLink } from "@/lib/site-info";
import EnquiryStatusSelect from "@/components/EnquiryStatusSelect";
import AiDraftReplyButton from "@/components/AiDraftReplyButton";

export default async function AdminEnquiriesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("enquiries").select("*").order("created_at", { ascending: false });
  const enquiries = (data ?? []) as Enquiry[];

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Enquiries</h1>

      {enquiries.length === 0 ? (
        <p className="text-sm text-black/50 border border-black/10 p-6">
          No enquiries yet. Submissions from the &quot;Custom &amp; Bulk Orders&quot; form will appear here.
        </p>
      ) : (
        <div className="border border-black/10 divide-y divide-black/10">
          {enquiries.map((e) => (
            <div key={e.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <div>
                  <p className="font-medium">{e.name}</p>
                  <p className="text-xs text-black/40">{new Date(e.created_at).toLocaleString("en-IN")}</p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#25D366] underline underline-offset-4"
                  >
                    {e.phone}
                  </a>
                  <EnquiryStatusSelect id={e.id} status={e.status} />
                </div>
              </div>
              <p className="text-sm text-black/70 mb-1">{e.message}</p>
              <p className="text-xs text-black/40 mb-2">
                {[e.occasion, e.budget, e.email].filter(Boolean).join(" · ")}
              </p>
              <AiDraftReplyButton enquiry={e} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
