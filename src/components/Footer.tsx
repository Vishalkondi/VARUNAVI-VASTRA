import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "./icons/SocialIcons";
import BorderMotif from "./BorderMotif";
import NewsletterForm from "./NewsletterForm";
import { SITE_INFO, whatsappLink } from "@/lib/site-info";

export default function Footer() {
  return (
    <footer className="mt-24 bg-[var(--color-ink)] text-[var(--color-ivory)]">
      <BorderMotif inverted />

      <div className="border-b border-white/10 py-16 text-center px-5">
        <h2 className="font-display text-2xl md:text-3xl text-[var(--color-gold-light)] mb-2">
          Subscribe to our emails
        </h2>
        <p className="text-sm text-white/60 mb-7">
          Be the first to know about new weaves and festive collections.
        </p>
        <NewsletterForm />
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <h3 className="font-display text-xl mb-3">{SITE_INFO.name}</h3>
          <p className="text-sm text-white/70 max-w-sm mb-5">
            {SITE_INFO.tagline} — handcrafted sarees for every occasion. {SITE_INFO.shipping}.
          </p>
          <div className="space-y-2 text-sm text-white/70 max-w-sm mb-6">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-white">
              <Phone size={15} className="mt-0.5 shrink-0" />
              {SITE_INFO.phone}
            </a>
            <p className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0" />
              <span>{SITE_INFO.address.line}</span>
            </p>
          </div>
          <div className="flex gap-3">
            {SITE_INFO.social.instagram && (
              <a
                href={SITE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:border-white hover:bg-white/10 transition-colors"
              >
                <InstagramIcon size={16} />
              </a>
            )}
            {SITE_INFO.social.youtube && (
              <a
                href={SITE_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:border-white hover:bg-white/10 transition-colors"
              >
                <YoutubeIcon size={16} />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-[var(--color-gold-light)] mb-4">
            Help
          </h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Customer Care
              </a>
            </li>
            <li><Link href="/cart" className="hover:text-white">My Orders</Link></li>
            <li><span className="text-white/50">{SITE_INFO.shipping}</span></li>
            <li><span className="text-white/50">{SITE_INFO.policy}</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-[var(--color-gold-light)] mb-4">
            Discover
          </h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link href="/products" className="hover:text-white">Shop</Link></li>
            <li><Link href="/enquiry" className="hover:text-white">Custom / Bulk Order</Link></li>
            <li><Link href="/products?category=Kanjeevaram" className="hover:text-white">Kanjeevaram</Link></li>
            <li><Link href="/products?category=Banarasi" className="hover:text-white">Banarasi</Link></li>
            <li><Link href="/products?category=Lehengas" className="hover:text-white">Lehengas</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.
      </div>

      <div className="flex justify-center py-10 border-t border-white/5">
        <Image
          src="/logo.png"
          alt={SITE_INFO.name}
          width={220}
          height={90}
          className="h-16 md:h-20 w-auto opacity-90"
        />
      </div>
    </footer>
  );
}
