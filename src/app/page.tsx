"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, CheckCircle, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="none"
        cardStyle="soft-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Why Us",
          id: "features",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Express Roofing"
      button={{
        text: "Get an Estimate",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Your Trusted Roofing Contractor in Mesa"
      description="Express Roofing delivers premium craftsmanship, durable materials, and exceptional customer service for every home roof replacement and repair."
      testimonials={[
        {
          name: "Susan Nagle",
          handle: "Local Resident",
          testimonial: "My roof was thoroughly inspected. All my concerns were addressed before I even asked about them.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-working-with-protection-helmet-full-shot_23-2149343641.jpg?_wi=1",
          imageAlt: "professional residential roofing service mesa az",
        },
        {
          name: "LRH",
          handle: "Local Guide",
          testimonial: "These guys are the greatest! We just had them do a total reroof and makeover. Could not be more pleased.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-helmet-working-roof-full-shot_23-2149343662.jpg?_wi=1",
          imageAlt: "professional residential roofing service mesa az",
        },
        {
          name: "Michael S.",
          handle: "Mesa Homeowner",
          testimonial: "Very happy with the outcome, speed of work and price.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-signing-papers-fr-new-house_23-2149383566.jpg?_wi=1",
          imageAlt: "professional residential roofing service mesa az",
        },
        {
          name: "Jennifer L.",
          handle: "Homeowner",
          testimonial: "I give 5-stars for the quality of workmanship. Highly recommend.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/novel-man-book-confidence-pen_1134-1266.jpg?_wi=1",
          imageAlt: "professional residential roofing service mesa az",
        },
        {
          name: "David K.",
          handle: "Local Resident",
          testimonial: "Professional, fast, and excellent communication throughout the process.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-tourist-using-mobile-app_1262-18583.jpg?_wi=1",
          imageAlt: "professional residential roofing service mesa az",
        },
      ]}
      buttons={[
        {
          text: "Get Your Free Estimate",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C8qdFFz1mYcB3HobS51N7GIdpb/uploaded-1776101786284-9lr769wr.png"
      imageAlt="professional residential roofing service mesa az"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/airbnb-host-welcoming-guests_23-2149871999.jpg",
          alt: "Airbnb host welcoming guests",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiley-couple-seeing-new-house-with-realtor_23-2148895440.jpg",
          alt: "Smiley couple seeing new house with realtor",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-excited-caucasian-guy-love-with-his-black-girlfriend_1262-20219.jpg",
          alt: "Happy excited Caucasian guy in love with his black girlfriend",
        },
        {
          src: "http://img.b2bpic.net/free-photo/female-realtor-handing-smiley-couple-keys-their-new-home_23-2148895468.jpg",
          alt: "Female realtor handing smiley couple the keys for their new home",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiley-female-realtor-showing-empty-house-young-couple_23-2148895449.jpg",
          alt: "Smiley female realtor showing empty house to young couple",
        },
      ]}
      avatarText="Trusted by 500+ happy Mesa homeowners"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Decades of Local Excellence"
      description="Located right in Mesa at 1640 S Davis, we have built a reputation for high-quality workmanship and honest assessments. We go the extra mile to ensure your roof is built to last in Arizona's climate."
      metrics={[
        {
          value: "117+",
          title: "Verified Reviews",
        },
        {
          value: "4.9",
          title: "Customer Rating",
        },
        {
          value: "Local",
          title: "Mesa Based",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C8qdFFz1mYcB3HobS51N7GIdpb/uploaded-1776102059324-zt4rfvx1.png"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
      imageAlt="professional roofing team on site"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: CheckCircle,
          title: "Thorough Inspections",
          description: "We identify all concerns, including ventilation and insulation, before starting your project.",
        },
        {
          icon: ShieldCheck,
          title: "Quality Craftsmanship",
          description: "Our team prides itself on precision and professional workmanship for every reroof.",
        },
        {
          icon: Award,
          title: "Proven Reputation",
          description: "With over 117 positive reviews, our track record shows we deliver quality results every time.",
        },
      ]}
      title="Why Choose Express Roofing?"
      description="From detailed inspections to superior installation, here is why your neighbors choose us."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Susan Nagle",
          handle: "Local Resident",
          testimonial: "My initial meeting with Express Roofing was great. My roof was thoroughly inspected. All my concerns were addressed.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-signing-papers-fr-new-house_23-2149383566.jpg?_wi=2",
        },
        {
          id: "2",
          name: "LRH",
          handle: "Local Guide",
          testimonial: "These guys are the greatest! We just had them do a total reroof and makeover. Could not be more pleased.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/novel-man-book-confidence-pen_1134-1266.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Michael S.",
          handle: "Mesa Homeowner",
          testimonial: "Very happy with the outcome, speed of work and price. Highly recommend.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-tourist-using-mobile-app_1262-18583.jpg?_wi=2",
        },
        {
          id: "4",
          name: "Jennifer L.",
          handle: "Homeowner",
          testimonial: "I give 5-stars for the quality of workmanship. Great team to work with.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cute-couple-holding-lamp_23-2147782380.jpg",
        },
        {
          id: "5",
          name: "David K.",
          handle: "Local Resident",
          testimonial: "Professional, honest, and fast. The best roofing contractor in Mesa.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-hitchhiking_23-2148989634.jpg",
        },
      ]}
      showRating={true}
      title="Voices of Our Community"
      description="See why our neighbors trust Express Roofing for all their roofing needs."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Ready for a Free Roof Estimate?"
      description="Get in touch with the local experts at Express Roofing. We are ready to help with your roof repair or replacement needs."
      buttonText="Request Quote"
      tag="Get Started Today"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Contact",
          items: [
            {
              label: "1640 S Davis, Mesa, AZ 85210",
              href: "#",
            },
            {
              label: "(480) 226-4245",
              href: "tel:4802264245",
            },
          ],
        },
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Reviews",
              href: "#testimonials",
            },
          ],
        },
      ]}
      logoText="Express Roofing"
      copyrightText="© 2025 Express Roofing LLC. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
