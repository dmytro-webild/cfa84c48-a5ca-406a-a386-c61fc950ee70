"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Award, Clock, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="blurBottom"
        cardStyle="layered-gradient"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Luxora Apps"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Defining the Future of Mobile Innovation"
      description="Luxora Apps is crafting the next generation of intuitive, high-performance mobile experiences. Stay tuned as we build the future."
      testimonials={[
        {
          name: "John Doe",
          handle: "@johndoe",
          testimonial: "Exceptional vision in software.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=jboev4&_wi=1",
          imageAlt: "luxury tech app background",
        },
        {
          name: "Jane Smith",
          handle: "@janesmith",
          testimonial: "Innovative solutions that set the bar.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=t9xnw2&_wi=1",
          imageAlt: "luxury tech app background",
        },
        {
          name: "Mike Ross",
          handle: "@mikeross",
          testimonial: "Reliable and high quality.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=29rio6&_wi=1",
          imageAlt: "luxury tech app background",
        },
        {
          name: "Sarah Lee",
          handle: "@sarahlee",
          testimonial: "The best development partner.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ji4uo3&_wi=1",
          imageAlt: "luxury tech app background",
        },
        {
          name: "Alex King",
          handle: "@alexking",
          testimonial: "Transformed our digital presence.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=i7p1sf&_wi=1",
          imageAlt: "luxury tech app background",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=jboev4&_wi=2"
      imageAlt="luxury tech app background"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3r6flj",
          alt: "tech executive portrait studio",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=a6782s",
          alt: "creative designer studio portrait",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=rsiynh",
          alt: "software engineer portrait professional",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=kkugck",
          alt: "product manager portrait professional",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=e6etx9",
          alt: "lead developer portrait studio",
        },
      ]}
      avatarText="Trusted by visionary leaders"
      marqueeItems={[
        {
          type: "text",
          text: "High Performance",
        },
        {
          type: "text",
          text: "Elegant UI/UX",
        },
        {
          type: "text",
          text: "Scalable Architecture",
        },
        {
          type: "text",
          text: "Seamless Integration",
        },
        {
          type: "text",
          text: "Future Ready",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="About Luxora"
      description="At Luxora Apps, we combine aesthetic perfection with robust engineering. Our team is dedicated to building apps that are as beautiful as they are functional."
      bulletPoints={[
        {
          title: "Premium Quality",
          description: "We prioritize high-end code and design.",
        },
        {
          title: "Modern Design",
          description: "Aesthetics are at the core of every app we build.",
        },
        {
          title: "Future Focused",
          description: "Always looking for the next innovation.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=t9xnw2&_wi=2"
      mediaAnimation="blur-reveal"
      imageAlt="professional mobile app design"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "UX Design",
          description: "Crafting intuitive flows for every user.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=29rio6&_wi=2",
          imageAlt: "gold app feature icons",
        },
        {
          title: "High Performance",
          description: "Apps that feel snappy and responsive.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ji4uo3&_wi=2",
          imageAlt: "modern app interface layout",
        },
        {
          title: "Future Integration",
          description: "Ready for future tech trends.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=i7p1sf&_wi=2",
          imageAlt: "app performance development",
        },
      ]}
      title="What We Do"
      description="Our development pipeline is designed for excellence across all mobile platforms."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Microsoft",
        "Google",
        "Apple",
        "Oracle",
        "IBM",
        "Intel",
        "Adobe",
      ]}
      title="Partnered Ecosystems"
      description="Building tools that seamlessly integrate with industry-leading platforms."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "10+",
          title: "Apps in Progress",
          description: "Under development",
          icon: Zap,
        },
        {
          id: "m2",
          value: "5+",
          title: "Years Experience",
          description: "Expert engineering team",
          icon: Award,
        },
        {
          id: "m3",
          value: "24/7",
          title: "Commitment",
          description: "Development speed",
          icon: Clock,
        },
      ]}
      title="Company Metrics"
      description="Our current progress and foundational expertise."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          date: "2023",
          title: "Founder",
          quote: "Luxora creates stunning visual experiences.",
          tag: "Design",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3r6flj",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=jboev4&_wi=3",
          imageAlt: "tech executive portrait studio",
        },
        {
          id: "t2",
          name: "Mike C.",
          date: "2023",
          title: "CEO",
          quote: "Professional development that excels.",
          tag: "Tech",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=a6782s",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=t9xnw2&_wi=3",
          imageAlt: "tech executive portrait studio",
        },
        {
          id: "t3",
          name: "Emily R.",
          date: "2023",
          title: "VP",
          quote: "Incredible communication and craft.",
          tag: "Strategy",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=rsiynh",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=29rio6&_wi=3",
          imageAlt: "tech executive portrait studio",
        },
        {
          id: "t4",
          name: "David K.",
          date: "2023",
          title: "Director",
          quote: "They truly understand modern mobile.",
          tag: "UX",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=kkugck",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ji4uo3&_wi=3",
          imageAlt: "tech executive portrait studio",
        },
        {
          id: "t5",
          name: "Linda M.",
          date: "2023",
          title: "CTO",
          quote: "The engineering depth is impressive.",
          tag: "Development",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=e6etx9",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=i7p1sf&_wi=3",
          imageAlt: "tech executive portrait studio",
        },
      ]}
      title="Client Feedback"
      description="What people are saying about our vision."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "When is the launch?",
          content: "Our apps are in deep development, launching soon.",
        },
        {
          id: "f2",
          title: "What platforms?",
          content: "We support iOS, Android, and Web.",
        },
        {
          id: "f3",
          title: "How to contact?",
          content: "Use the form at the bottom.",
        },
      ]}
      title="Common Inquiries"
      description="Everything you need to know about our status."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Stay Updated"
      title="Get Early Access"
      description="Sign up to be notified when our applications launch."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=cj6lrp"
      imageAlt="gold digital network nodes"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Luxora Apps",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Features",
              href: "#features",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Luxora Apps"
      bottomRightText="All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
