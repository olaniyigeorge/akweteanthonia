import { ScrollAnimator } from "./components/scroll-animator";
import { AboutSection } from "./components/sections/about-section";
import { BillingSection } from "./components/sections/billing-section";
import { CertificatesSection } from "./components/sections/certificates-section";
import { ContactSection } from "./components/sections/contact-section";
import { CoreExpertiseSection } from "./components/sections/core-expertise-section";
import { CustomerSupportSection } from "./components/sections/customer-support-section";
import { DocumentationSection } from "./components/sections/documentation-section";
import { FooterSection } from "./components/sections/footer-section";
import { GraphicDesignsSection } from "./components/sections/graphic-designs-section";
import { HeroSection } from "./components/sections/hero-section";
import { InstallationSection } from "./components/sections/installation-section";
import { MeetingAgendaSection } from "./components/sections/meeting-agenda-section";
import { ServicesRatesSection } from "./components/sections/services-rates-section";
import { SocialMediaSection } from "./components/sections/social-media-section";
import { TeamOnboardingSection } from "./components/sections/team-onboarding-section";
import { TestimonialsSection } from "./components/sections/testimonials-section";
import { ToolsSection } from "./components/sections/tools-section";
import { TrelloWorkspaceSection } from "./components/sections/trello-workspace-section";
import { VendorCoordinationSection } from "./components/sections/vendor-coordination-section";
import { WorkflowPabblySection } from "./components/sections/workflow-pabbly-section";
import { WorkflowSheetsSection } from "./components/sections/workflow-sheets-section";

export default function Home() {
  return (
    <main id="top">
      <ScrollAnimator />
      <HeroSection />
      <AboutSection />
      <CoreExpertiseSection />
      <CustomerSupportSection />
      <BillingSection />
      <InstallationSection />
      <VendorCoordinationSection />
      <DocumentationSection />
      <TeamOnboardingSection />
      <TrelloWorkspaceSection />
      <MeetingAgendaSection />
      <SocialMediaSection />
      <WorkflowPabblySection />
      <WorkflowSheetsSection />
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
