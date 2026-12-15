import { About } from "../components/sections/About";
import { Contact } from "../components/sections/Contact";
import { Hero } from "../components/sections/Hero";
import { Products } from "../components/sections/Products";
import { usePageMeta } from "../hooks/usePageMeta";

const TITLE = "Mayank Enterprise — Industrial Trader and Distributor, GIDC Vapi";
const DESCRIPTION =
  "Mayank Enterprise is an industrial trader and distributor in GIDC, Vapi, Gujarat. We supply industrial piping, valves, structural steel, fasteners, welding consumables and machinery, automation equipment, cutting tools, abrasives and PPE.";

export function HomePage() {
  usePageMeta(TITLE, DESCRIPTION);
  return (
    <>
      <Hero />
      <Products />
      <About />
      <Contact />
    </>
  );
}
