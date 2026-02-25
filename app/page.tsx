import { loadContent } from "@/lib/loadContent";
import Hero from "@/components/modules/Hero";
import Services from "@/components/modules/Services";
import Pricing from "@/components/modules/Pricing";
import Reviews from "@/components/modules/Reviews";
import FAQ from "@/components/modules/FAQ";
import Gallery from "@/components/modules/Gallery";
import Contact from "@/components/modules/Contact";
import Booking from "@/components/modules/Booking";

export default function Home() {
  const content = loadContent();
  const { modules } = content;

  return (
    <>
      {modules.hero && <Hero content={content} />}
      {modules.services && <Services content={content} />}
      {modules.pricing && <Pricing content={content} />}
      {modules.reviews && <Reviews content={content} />}
      {modules.faq && <FAQ content={content} />}
      {modules.gallery && <Gallery content={content} />}
      {modules.contact && <Contact content={content} />}
      {modules.booking && <Booking content={content} />}

      <footer
        className="px-6 py-8 text-center text-sm text-white/70"
        style={{ backgroundColor: content.colors.secondary }}
      >
        &copy; {new Date().getFullYear()} {content.business_name}. All rights
        reserved.
      </footer>
    </>
  );
}
