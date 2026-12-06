import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { CampaignBanner } from "@/components/christmas/CampaignBanner";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TrustFeatures } from "@/components/sections/TrustFeatures";
import { EmergencyNightSection } from "@/components/sections/EmergencyNightSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: {
    absolute: business.regionLabel
      ? `24/7 Locksmith & Handyman in ${business.regionLabel} | ${business.name}`
      : `${business.name} | 24/7 Lockout Service & Handyperson Help`,
  },
  description: `Locked out${
    business.regionLabel ? ` in ${business.regionLabel}` : ""
  }? Call Jack Pro for emergency lockout help 24/7 — even after midnight. Friendly local locksmith and handyperson for repairs, installation and assembly. Call ${business.phone.display}.`,
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function HomePage() {
  return (
    <>
      <CampaignBanner />
      <HeroSection />
      <ServicesGrid />
      <TrustFeatures />
      <EmergencyNightSection />
      <ReviewsSection />
      <ContactCTA />
    </>
  );
}
