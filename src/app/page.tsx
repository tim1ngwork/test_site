import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { SchedulePreview } from "@/components/home/SchedulePreview";
import { PricingPreview } from "@/components/home/PricingPreview";
import { ReviewsPreview } from "@/components/home/ReviewsPreview";
import { ContactCta } from "@/components/home/ContactCta";

// Корневая страница — серверный компонент; тяжёлые подгрузки идут по требованию.
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <SchedulePreview />
      <PricingPreview />
      <ReviewsPreview />
      <ContactCta />
    </>
  );
}
