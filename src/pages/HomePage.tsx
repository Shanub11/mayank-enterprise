import { BrandsStrip } from "../components/sections/BrandsStrip";
import { CategoryCards } from "../components/sections/CategoryCards";
import { Contact } from "../components/sections/Contact";
import { EnquiryCta } from "../components/sections/EnquiryCta";
import { FeaturedProducts } from "../components/sections/FeaturedProducts";
import { Hero } from "../components/sections/Hero";
import { IndustriesServed } from "../components/sections/IndustriesServed";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { usePageMeta } from "../hooks/usePageMeta";
import { HOME_META } from "../lib/pageMeta";

export function HomePage() {
  usePageMeta(HOME_META);
  return (
    <>
      <Hero />
      <BrandsStrip />
      <CategoryCards />
      <FeaturedProducts />
      <WhyChooseUs />
      <IndustriesServed />
      <EnquiryCta />
      <Contact />
    </>
  );
}
