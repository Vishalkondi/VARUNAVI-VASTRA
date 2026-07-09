import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import CategoryGrid from "@/components/CategoryGrid";
import BorderMotif from "@/components/BorderMotif";
import NewArrivals from "@/components/NewArrivals";
import BestSelling from "@/components/BestSelling";
import QuickHits from "@/components/QuickHits";
import AiShowcase from "@/components/AiShowcase";
import Testimonials from "@/components/Testimonials";
import EnquiryBanner from "@/components/EnquiryBanner";
import { getAllProducts } from "@/lib/data/products";

export default async function Home() {
  const all = await getAllProducts();

  return (
    <>
      <Hero />
      <TrustBadges />
      <BorderMotif />
      <CategoryGrid />
      <NewArrivals products={[...all].reverse()} />
      <BestSelling products={all.filter((p) => p.is_featured)} />
      <QuickHits />
      <AiShowcase />
      <Testimonials />
      <EnquiryBanner />
    </>
  );
}
