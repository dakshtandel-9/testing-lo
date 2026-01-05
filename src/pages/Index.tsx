import { motion } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import CTABanner from "@/components/CTABanner";
import FooterCTA from "@/components/FooterCTA";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>SpriteAds - We Turn Ad Spend Into Scalable Growth</title>
        <meta 
          name="description" 
          content="Data-driven campaigns built to lower CPI, scale conversions, and maximize ROI across global markets." 
        />
        <meta name="keywords" content="performance marketing, CPI, CPA, CPC, branding, campaign management, digital advertising" />
      </Helmet>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Header />
        <main>
          <HeroSection />
          <ServicesSection />
          <AboutSection />
          <CTABanner />
          <FooterCTA />
        </main>
      </motion.div>
    </>
  );
};

export default Index;