import { CategoryCards } from "../components/sections/CategoryCards";
import { Contact } from "../components/sections/Contact";
import { EnquiryCta } from "../components/sections/EnquiryCta";
import { FactsStrip } from "../components/sections/FactsStrip";
import { FeaturedProducts } from "../components/sections/FeaturedProducts";
import { Hero } from "../components/sections/Hero";
import { IndustriesServed } from "../components/sections/IndustriesServed";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { usePageMeta } from "../hooks/usePageMeta";

const TITLE = "Mayank Enterprise — Industrial Trader and Distributor, GIDC Vapi";
const DESCRIPTION =
  "Mayank Enterprise is an industrial trader and distributor in GIDC, Vapi, Gujarat. We supply industrial piping, valves, structural steel, fasteners, welding consumables and machinery, automation equipment, cutting tools, abrasives and PPE.";

export function HomePage() {
  usePageMeta(TITLE, DESCRIPTION);
  return (
    <>
      <Hero />
      <FactsStrip />
      <CategoryCards />
      <FeaturedProducts />
      <WhyChooseUs />
      <IndustriesServed />
      <EnquiryCta />
      <Contact />
    </>
  );
}
