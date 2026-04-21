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
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Packages",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="B Bold Salon"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="B Bold Family Saloon"
      description="Premium salon services crafted for the modern you. Experience luxury styling, makeup, skincare, and bridal expertise in one elegant space."
      buttons={[
        {
          text: "Book Your Transformation",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cozy-loungers-health-spa-with-no-people-copy-space_637285-6704.jpg",
          imageAlt: "Luxurious salon interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-still-life-with-stone-table-minimalist-decor_23-2151994384.jpg",
          imageAlt: "Skincare treatment room",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-getting-her-hair-dyed-beauty-salon_23-2149167364.jpg",
          imageAlt: "Hair styling professional",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/empty-hotel-reception-entryway-with-glamorous-decorations_482257-87376.jpg",
          imageAlt: "Beauty salon design",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-woman-applying-hairdresser-hairstylist-beauty-saloon_627829-4642.jpg",
          imageAlt: "Styling session",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/makeup-brushes-cosmetics-near-mirror_23-2147784017.jpg",
          imageAlt: "Makeup artist station",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          title: "Hair Styling",
          author: "Professional Team",
          description: "Precision cuts and styling tailored to your persona.",
          tags: [
            "Hair",
            "Style",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-pampering-face-man-salon_23-2147736958.jpg",
          imageAlt: "Modern haircut styling scissors",
        },
        {
          id: "s2",
          title: "Artistic Makeup",
          author: "Expert Artists",
          description: "Enhance your natural beauty with expert makeup application.",
          tags: [
            "Makeup",
            "Beauty",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-newlywed-beautiful-woman-start-preparation-wedding-day-floral-bathrobe_273443-2686.jpg",
          imageAlt: "Professional makeup brushes palette",
        },
        {
          id: "s3",
          title: "Skincare",
          author: "Specialist",
          description: "Rejuvenating facials and treatments for healthy skin.",
          tags: [
            "Skincare",
            "Health",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-asian-woman-posing-towel-after-shower_197531-19624.jpg",
          imageAlt: "Skincare facial treatment luxury",
        },
      ]}
      title="Our Expert Services"
      description="Professional expertise meets modern luxury. Discover our specialized treatments designed for your unique needs."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact"
      tag="Excellence"
      metrics={[
        {
          id: "m1",
          value: "10K+",
          description: "Happy Clients Served",
        },
        {
          id: "m2",
          value: "15+",
          description: "Awards & Recognitions",
        },
        {
          id: "m3",
          value: "20+",
          description: "Professional Stylists",
        },
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          badge: "Popular",
          price: "$150",
          subtitle: "Luxury Hair Package",
          features: [
            "Full cut",
            "Blowout",
            "Deep conditioning",
          ],
        },
        {
          id: "p2",
          badge: "New",
          price: "$200",
          subtitle: "Bridal Transformation",
          features: [
            "Full makeup",
            "Bridal hair styling",
            "Pre-event consult",
          ],
        },
        {
          id: "p3",
          badge: "Essential",
          price: "$100",
          subtitle: "Skincare Rejuvenation",
          features: [
            "Facial deep clean",
            "Massage",
            "Moisturizing mask",
          ],
        },
      ]}
      title="Select Your Service"
      description="Curated packages for every occasion and need."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Miller",
          handle: "@sarah",
          testimonial: "The best salon experience ever. I felt like a queen!",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-smiling-woman-is-trying-beautiful-necklace-posh-jewellery-shop_613910-20742.jpg",
        },
        {
          id: "t2",
          name: "Emma Watson",
          handle: "@emma",
          testimonial: "Absolutely amazing bridal makeup, highly recommend.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-female-dentist-dentistry-concept-dental-treatment_169016-67039.jpg",
        },
        {
          id: "t3",
          name: "Chloe Smith",
          handle: "@chloe",
          testimonial: "Very professional and friendly atmosphere. Love my hair.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-taking-face-mask-off_23-2148665443.jpg",
        },
        {
          id: "t4",
          name: "Anna Scott",
          handle: "@anna",
          testimonial: "My skin has never felt better after the facials.",
          imageSrc: "http://img.b2bpic.net/free-photo/baking-time-with-best-grandmother_329181-17830.jpg",
        },
        {
          id: "t5",
          name: "Julia Roberts",
          handle: "@julia",
          testimonial: "The attention to detail in every service is impeccable.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-dress-cafe_273609-4057.jpg",
        },
      ]}
      title="Client Stories"
      description="Hear what our wonderful clients have to say about their transformation."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do I need an appointment?",
          content: "Yes, we recommend booking in advance to ensure your preferred time slot.",
        },
        {
          id: "f2",
          title: "What payment methods do you accept?",
          content: "We accept all major credit cards, digital payments, and cash.",
        },
        {
          id: "f3",
          title: "Do you offer bridal services?",
          content: "Yes, we have specialized packages for bridal hair and makeup.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about our services and booking."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      title="Book Your Spot"
      description="Transform your look today. Contact us to schedule your next appointment."
      buttonText="Book Now"
      tag="Get in touch"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="B Bold Salon"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Hair",
              href: "#services",
            },
            {
              label: "Makeup",
              href: "#services",
            },
            {
              label: "Skincare",
              href: "#services",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
