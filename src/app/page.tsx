"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeLargeTitles"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        { name: "Home", id: "hero" },
        { name: "Services", id: "services" },
        { name: "Packages", id: "pricing" },
        { name: "FAQ", id: "faq" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="B Bold Salon"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="B Bold Family Saloon"
      description="Premium salon services with a touch of traditional Indian artistry. Experience luxury styling, makeup, and skincare crafted for your unique elegance."
      buttons={[
        { text: "Book Your Transformation", href: "#contact" },
      ]}
      slides={[
        { imageSrc: "http://img.b2bpic.net/free-photo/cozy-loungers-health-spa-with-no-people-copy-space_637285-6704.jpg", imageAlt: "Luxurious salon interior" },
        { imageSrc: "http://img.b2bpic.net/free-photo/elegant-still-life-with-stone-table-minimalist-decor_23-2151994384.jpg", imageAlt: "Skincare treatment room" },
        { imageSrc: "http://img.b2bpic.net/free-photo/woman-getting-her-hair-dyed-beauty-salon_23-2149167364.jpg", imageAlt: "Hair styling professional" },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        { id: "s1", title: "Hair Styling", author: "Professional Team", description: "Modern precision cuts blended with traditional styling techniques.", tags: ["Hair", "Style"], imageSrc: "http://img.b2bpic.net/free-photo/woman-pampering-face-man-salon_23-2147736958.jpg", imageAlt: "Modern haircut styling" },
        { id: "s2", title: "Bridal Artistry", author: "Expert Artists", description: "Exquisite bridal makeup inspired by timeless cultural aesthetics.", tags: ["Makeup", "Bridal"], imageSrc: "http://img.b2bpic.net/free-photo/portrait-newlywed-beautiful-woman-start-preparation-wedding-day-floral-bathrobe_273443-2686.jpg", imageAlt: "Professional makeup" },
        { id: "s3", title: "Royal Skincare", author: "Specialist", description: "Rejuvenating facials using natural ingredients for a radiant glow.", tags: ["Skincare", "Wellness"], imageSrc: "http://img.b2bpic.net/free-photo/attractive-asian-woman-posing-towel-after-shower_197531-19624.jpg", imageAlt: "Facial treatment" },
      ]}
      title="Our Cultural Elegance Services"
      description="Professional expertise meets heritage beauty. Discover our specialized treatments designed for your unique needs."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact"
      tag="Excellence"
      metrics={[
        { id: "m1", value: "10K+", description: "Happy Clients Served" },
        { id: "m2", value: "15+", description: "Cultural Awards Won" },
        { id: "m3", value: "20+", description: "Certified Stylists" },
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        { id: "p1", badge: "Popular", price: "$150", subtitle: "Luxury Hair Package", features: ["Full cut", "Blowout", "Deep conditioning"] },
        { id: "p2", badge: "Classic", price: "$200", subtitle: "Bridal Transformation", features: ["Full makeup", "Traditional hair styling", "Pre-event consult"] },
        { id: "p3", badge: "Essential", price: "$100", subtitle: "Skincare Rejuvenation", features: ["Facial deep clean", "Massage", "Moisturizing mask"] },
      ]}
      title="Choose Your Experience"
      description="Curated luxury packages for every occasion and need."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        { id: "t1", name: "Sarah Miller", handle: "@sarah", testimonial: "The best salon experience ever. I felt like a queen!", imageSrc: "http://img.b2bpic.net/free-photo/elegant-smiling-woman-is-trying-beautiful-necklace-posh-jewellery-shop_613910-20742.jpg" },
        { id: "t2", name: "Emma Watson", handle: "@emma", testimonial: "Absolutely amazing bridal makeup, highly recommend.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-female-dentist-dentistry-concept-dental-treatment_169016-67039.jpg" },
      ]}
      title="Client Stories"
      description="Hear what our clients have to say about their transformations."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      buttons={[
        { text: "Book Appointment", href: "#contact" },
        { text: "Ask a Question", href: "#contact" },
      ]}
      faqs={[
        { id: "f1", title: "Do I need an appointment?", content: "Yes, we recommend booking in advance to ensure your preferred time slot." },
        { id: "f2", title: "What payment methods do you accept?", content: "We accept all major credit cards, digital payments, and cash." },
        { id: "f3", title: "Do you offer traditional bridal services?", content: "Yes, we have specialized packages incorporating traditional styles and modern techniques." },
      ]}
      title="Common Questions"
      description="Everything you need to know about our services and booking."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{ variant: "sparkles-gradient" }}
      title="Book Your Spot"
      description="Ready for your transformation? Contact us to schedule your next appointment."
      buttonText="Book Now"
      tag="Get in touch"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="B Bold Salon"
      columns={[
        { title: "Services", items: [{ label: "Hair", href: "#services" }, { label: "Makeup", href: "#services" }, { label: "Skincare", href: "#services" }] },
        { title: "Company", items: [{ label: "About Us", href: "#about" }, { label: "Contact", href: "#contact" }] },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
