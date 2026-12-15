import { HeroSection } from "@/components/HeroSection";
import { PopularStories } from "@/components/PopularStories";
import { FeaturedCategories } from "@/components/FeaturedCategories";
import { PopularItemsSection } from "@/components/PopularItemsSection";
import { FreshJuiceSection } from "@/components/FreshJuiceSection";
import { NoodlesMasterSection } from "@/components/NoodlesMasterSection";
import { FriedRicePromoSection } from "@/components/FriedRicePromoSection";
import { MorningDelightsSection } from "@/components/MorningDelightsSection";
import { DessertsMilkshakesSection } from "@/components/DessertsMilkshakesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { OrderingPlatformsSection } from "@/components/OrderingPlatformsSection";
import { LocationSection } from "@/components/LocationSection";
import { SocialSection } from "@/components/SocialSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PopularStories />
      <FeaturedCategories />
      <PopularItemsSection />
      <FreshJuiceSection />
      <NoodlesMasterSection />
      <FriedRicePromoSection />
      <MorningDelightsSection />
      <DessertsMilkshakesSection />
      <WhyChooseSection />
      <OrderingPlatformsSection />
      <LocationSection />
      <SocialSection />
    </>
  );
}
