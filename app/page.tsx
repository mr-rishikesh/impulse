import { getPageBySlug } from "@/lib/content";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import HeroSlider from "./components/HeroSlider";
import ServicesSection from "./components/ServicesSection";
import WhyWorkWithUs from "./components/WhyWorkWithUs";
import ProjectsSection from "./components/ProjectsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import BlogSection from "./components/BlogSection";
import FAQSection from "./components/FAQSection";
import CTABanner from "./components/CTABanner";
import ContactSection from "./components/ContactSection";

export async function generateMetadata() {
  const page = await getPageBySlug("home");
  if (!page) return { title: "Impulse Branding Solutions" };

  return buildMetadata({
    title: page.title,
    excerpt: page.excerpt,
    path: "",
    seo: page.seo,
    images: page.images,
  });
}

export default async function HomePage() {
  const page = await getPageBySlug("home");
  const faqJsonLd = page ? buildFaqJsonLd(page.seo.faqSchema) : null;

  return (
    <>
      <HeroSlider />
      <ServicesSection />
      <WhyWorkWithUs />
      <ProjectsSection />
      <TestimonialsSection />
      <CTABanner />
      <BlogSection />
      <FAQSection />
      <ContactSection />

      {/* FAQ JSON-LD Structured Data */}
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
    </>
  );
}
