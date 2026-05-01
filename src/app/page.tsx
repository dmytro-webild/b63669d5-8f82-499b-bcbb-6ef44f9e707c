"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Heart, Shield, Truck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="medium"
        background="aurora"
        cardStyle="subtle-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Shop",
          id: "#products",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Rivo"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="Locally Made Globally Minded Rivo Style"
      description="Rivo connects you with handpicked fashion from local suppliers, curated by students who get style. Shop trending pieces, track every order, and support the community behind every purchase."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-photo-young-magnificent-woman-pink-shirt_158595-1036.jpg?_wi=1",
          imageAlt: "Trendy fashion style",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/textured-yellow-coat-close-up_23-2148237598.jpg?_wi=1",
          imageAlt: "Clothing quality detail",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-friends-posing-together_52683-88926.jpg?_wi=1",
          imageAlt: "Group style session",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/zero-waste-beauty-products_23-2149304155.jpg",
          imageAlt: "Curated fashion outfit",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/happy-excited-shopaholic-staring-accessories-shop-window-holding-shopping-bags-standing-store-outside-front-view-through-glass-window-shopping-concept_74855-11777.jpg",
          imageAlt: "Student order experience",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/collection-quail-eggs-near-feathers-can_23-2148073846.jpg",
          imageAlt: "Fashion product display",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-woman-posing-together_23-2148547010.jpg",
          imageAlt: "Fashion product display",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/unboxing_23-2148161714.jpg",
          imageAlt: "Student order experience",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/composition-clothes-accessories-suitcase_23-2149064271.jpg",
          imageAlt: "Curated fashion outfit",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-young-friends-outdoors_23-2148140808.jpg",
          imageAlt: "Group style session",
        },
      ]}
      buttons={[
        {
          text: "Explore Collections",
          href: "#products",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-portrait-with-overexposed-moving-style_23-2149495261.jpg",
          alt: "Fashion customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-woman-posing-with-cloth_23-2148546946.jpg",
          alt: "Fashion customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-ladder-with-flowers-bouquet-coat_23-2148079438.jpg",
          alt: "Fashion customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-nature-with-clothesline_23-2148170341.jpg",
          alt: "Fashion customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/spring-wardrobe-switch-high-angle_23-2150264184.jpg",
          alt: "Fashion customer 5",
        },
      ]}
      avatarText="Join 10,000+ fashion lovers"
      marqueeItems={[
        {
          type: "text",
          text: "Locally Made",
        },
        {
          type: "text",
          text: "Student Curated",
        },
        {
          type: "text",
          text: "Trend Focused",
        },
        {
          type: "text",
          text: "Sustainable",
        },
        {
          type: "text",
          text: "Community Driven",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "The Rivo Story",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/busy-attractive-young-modern-businesswoman-prepare-project-reading-article-sit-near-window-cafe-table-drink-coffee-thinking-look-laptop-display-female-student-tutor-make-arrangements-future-lesson_197531-30632.jpg",
          alt: "Our studio team",
        },
        {
          type: "text",
          content: "Built by students, for the modern generation.",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Authenticity First",
          description: "Handpicked collections from vetted local suppliers.",
          icon: Shield,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-online-shopping-concept_23-2148625696.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-using-sewing-machine_23-2148754139.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-photo-young-magnificent-woman-pink-shirt_158595-1036.jpg?_wi=2",
          imageAlt: "quality fashion fabric close up",
        },
        {
          title: "Shipping Transparency",
          description: "Track your order every step of the way.",
          icon: Truck,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/worker-picking-box_1156-308.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/deliveryman-with-blue-cap-moving-boxes_1156-309.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/textured-yellow-coat-close-up_23-2148237598.jpg?_wi=2",
          imageAlt: "quality fashion fabric close up",
        },
        {
          title: "Local Impact",
          description: "Supporting student entrepreneurs and communities.",
          icon: Heart,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/two-interracial-female-friends-browse-internet-mobile-phone-read-news_273609-44361.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/still-life-graphic-design-office_23-2151345401.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-friends-posing-together_52683-88926.jpg?_wi=2",
          imageAlt: "quality fashion fabric close up",
        },
      ]}
      title="Why Rivo?"
      description="Authentic fashion, seamless experience, and local impact."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Denim Jacket",
          price: "$89",
          variant: "Classic",
          imageSrc: "http://img.b2bpic.net/free-photo/fashionable-woman-wearing-denim-jacket_23-2148859645.jpg",
        },
        {
          id: "2",
          name: "Floral Shirt",
          price: "$45",
          variant: "Summer",
          imageSrc: "http://img.b2bpic.net/free-photo/view-hawaiian-shirt-hanger-with-garland_23-2149366042.jpg",
        },
        {
          id: "3",
          name: "Linen Trousers",
          price: "$65",
          variant: "Casual",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-portrait-with-flowers_23-2148830423.jpg",
        },
        {
          id: "4",
          name: "Cotton Sweater",
          price: "$55",
          variant: "Knit",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-textured-knitted-blankets-stack_169016-16558.jpg",
        },
        {
          id: "5",
          name: "Logo Tote",
          price: "$25",
          variant: "Essential",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-beach-bag-ready-travel_23-2150440677.jpg",
        },
        {
          id: "6",
          name: "Leather Belt",
          price: "$40",
          variant: "Luxury",
          imageSrc: "http://img.b2bpic.net/free-photo/technological-background-concept_23-2148882657.jpg",
        },
      ]}
      title="New Arrivals"
      description="Trending pieces curated for you."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "150+",
          title: "Local Brands",
          description: "Supporting diverse entrepreneurs.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-with-albinism-posing-studio_23-2150535704.jpg",
        },
        {
          id: "m2",
          value: "10k+",
          title: "Happy Buyers",
          description: "Fashion-conscious young adults.",
          imageSrc: "http://img.b2bpic.net/free-photo/plant-sale-free-shipping-online-delivery_53876-130005.jpg",
        },
        {
          id: "m3",
          value: "5k+",
          title: "Items Shipped",
          description: "Curated with care.",
          imageSrc: "http://img.b2bpic.net/free-photo/arrows-pointing_23-2148488392.jpg",
        },
      ]}
      title="Rivo by the Numbers"
      description="Building a community-focused fashion future."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "Buyer",
          company: "Student",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-pleased-africanamerican-girl-wearing-white-tshirt-showing-okay-signs-praise_1258-179342.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "Influencer",
          company: "Trends",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-couch_23-2148539857.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Gift-Buyer",
          company: "Personal",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-showing-present_23-2147716007.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Supporter",
          company: "Community",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-2000s-fashion-style-posing-together-with-tv_23-2149442864.jpg",
        },
        {
          id: "5",
          name: "Anna Smith",
          role: "Fashionista",
          company: "Creator",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/tanned-young-attractive-woman-green-floral-dress-looks-up-holds-phone-pink-case-sits-chair-cozy-dressing-room_197531-29861.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "4.9",
          label: "Avg Rating",
        },
        {
          value: "98%",
          label: "Retention",
        },
        {
          value: "100%",
          label: "Verified",
        },
      ]}
      title="Community Voices"
      description="Hear what our amazing Rivo buyers are saying."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do returns work?",
          content: "You can initiate a return within 30 days.",
        },
        {
          id: "f2",
          title: "Where do you ship?",
          content: "We ship globally.",
        },
        {
          id: "f3",
          title: "How can I support?",
          content: "Shop, share, and spread the word.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Have questions? We've got answers."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch"
      description="Have inquiries about our student-run operations?"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email",
          required: true,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/office-desk-with-computer-screen-lamp_23-2148821872.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/gray-marble-pattern-texture-ai-generated-image_511042-633.jpg"
      logoText="Rivo"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Shop",
              href: "#products",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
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
