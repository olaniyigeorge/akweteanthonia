import { ImageLightbox } from "./components/image-lightbox";
import { ScrollAnimator } from "./components/scroll-animator";
import { SiteHeader } from "./components/site-header";
import { AboutSection } from "./components/sections/about-section";
import { CertificatesSection } from "./components/sections/certificates-section";
import { ContactSection } from "./components/sections/contact-section";
import { CoreExpertiseSection } from "./components/sections/core-expertise-section";
import { FooterSection } from "./components/sections/footer-section";
import { GraphicDesignsSection } from "./components/sections/graphic-designs-section";
import { HeroSection } from "./components/sections/hero-section";
import { ServicesRatesSection } from "./components/sections/services-rates-section";
import { TestimonialsSection } from "./components/sections/testimonials-section";
import { ToolsSection } from "./components/sections/tools-section";
import { WorkGallerySection } from "./components/sections/work-gallery-section";

export default function Home() {
  return (
    <main id="top">
      <SiteHeader />
      <ScrollAnimator />
      <ImageLightbox />
      <HeroSection />
      <AboutSection />
      <CoreExpertiseSection />
      <WorkGallerySection />
      <GraphicDesignsSection />
      <ToolsSection />
      <CertificatesSection />
      <TestimonialsSection />
      <ServicesRatesSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
