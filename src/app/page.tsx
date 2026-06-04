import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AboutSection from "@/components/home/AboutSection";
import ProcessSection from "@/components/home/ProcessSection";
import ServiceAreasSection from "@/components/home/ServiceAreasSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import PromotionalBanner from "@/components/home/PromotionalBanner";
import FAQSection from "@/components/home/FAQSection";
import ContactSection from "@/components/home/ContactSection";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero Folder */}
      <Hero />

      {/* 2. Trust Badges Row */}
      <TrustBar />

      {/* 3. Services Directory Grid */}
      <ServicesOverview />

      {/* 4. Core Value Proposition Section */}
      <WhyChooseUs />

      {/* 5. Team & Local Roots About Segment */}
      <AboutSection />

      {/* 6. Client Journey Timeline */}
      <ProcessSection />

      {/* 7. Service Areas Map / Directory */}
      <ServiceAreasSection />

      {/* 8. Verified Customer Feedback */}
      <TestimonialsSection />

      {/* 9. Same-day urgent banner */}
      <PromotionalBanner />

      {/* 10. FAQ Accordions with inline schemas */}
      <FAQSection />

      {/* 11. Office contact card & full form */}
      <ContactSection />
    </div>
  );
}
