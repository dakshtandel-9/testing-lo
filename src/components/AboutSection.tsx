import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import dashboardImage from "@/assets/dashboard-tablet.gif";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="inline-block w-8 h-px bg-foreground"></span>
              <span className="text-sm font-medium uppercase tracking-wider text-foreground">
                About us
              </span>
            </motion.div>

            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              The great team of industry experts behind SpriteAds
            </motion.h2>

            <motion.p
              className="text-muted-foreground text-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              SpriteAds is a performance marketing agency built for scale. We combine data-driven strategies 
              with global reach to help brands maximize their advertising ROI. With expertise in CPI, CPA, CPC, 
              and full-funnel execution, we turn ad spend into measurable growth across 50+ markets worldwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button className="bg-primary text-primary-foreground rounded-full px-8 h-12 font-medium">
                About us
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          </div>

          {/* Right - Image */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src={dashboardImage}
                alt="SpriteAds Team Dashboard"
                className="w-full rounded-2xl"
              />
              
              {/* Decorative elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-8 h-8"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <svg viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="#A78BFA" strokeWidth="2"/>
                </svg>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-4 -left-4 w-6 h-6"
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <svg viewBox="0 0 20 20" fill="none">
                  <rect x="2" y="2" width="16" height="16" stroke="#F5C846" strokeWidth="2"/>
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;