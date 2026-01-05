import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroVideo from "@/assets/hero-video-new.mp4";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-background overflow-hidden pt-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[calc(100vh-5rem)] py-12 lg:py-20 gap-12 lg:gap-8">
          
          {/* Left side - Content */}
          <div className="flex-1 max-w-xl lg:max-w-lg xl:max-w-xl space-y-6 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-2"
            >
              <span className="inline-block w-8 h-px bg-foreground"></span>
              <span className="text-sm font-medium uppercase tracking-wider text-foreground">
                Performance Marketing
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-foreground"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              We turn ad spend into{" "}
              <span className="relative inline-block">
                <span className="relative z-10">scalable</span>
                {/* Yellow ellipse highlight */}
                <svg
                  className="absolute -inset-x-2 -inset-y-1 w-[calc(100%+16px)] h-[calc(100%+8px)]"
                  viewBox="0 0 200 60"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <motion.ellipse
                    cx="100"
                    cy="30"
                    rx="95"
                    ry="25"
                    stroke="#F5C846"
                    strokeWidth="3"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                  />
                </svg>
              </span>{" "}
              growth
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Data-driven campaigns built to lower CPI, scale conversions, and maximize ROI across global markets.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 h-14 text-base font-medium"
              >
                Get in touch
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
              <Button
                variant="outline"
                className="rounded-full px-8 h-14 text-base font-medium border-border hover:bg-secondary"
              >
                Our services
              </Button>
            </motion.div>
          </div>

          {/* Right side - Illustration/Video */}
          <motion.div
            className="flex-1 flex items-center justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative w-full max-w-lg lg:max-w-xl xl:max-w-2xl">
              {/* Decorative elements around video */}
              <motion.div 
                className="absolute -top-8 -right-8 w-16 h-16"
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <svg viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="15" stroke="#A78BFA" strokeWidth="2" strokeDasharray="4 4"/>
                </svg>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-4 -left-4 w-8 h-8"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <svg viewBox="0 0 20 20" fill="none">
                  <polygon points="10,0 20,20 0,20" fill="#F5C846"/>
                </svg>
              </motion.div>

              <motion.div 
                className="absolute top-1/2 -left-12 w-6 h-6"
                animate={{ x: [0, 5, 0], rotate: [0, 180, 360] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="M10 0L12 8L20 10L12 12L10 20L8 12L0 10L8 8L10 0Z" fill="#1E1E1E"/>
                </svg>
              </motion.div>

              <video
                src={heroVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full rounded-2xl"
              />

              {/* Small decorative icons */}
              <motion.div 
                className="absolute -right-6 top-1/4"
                animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
              >
                <div className="w-10 h-10 bg-[#F5C846] rounded-lg flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M3 8L12 2L21 8V16L12 22L3 16V8Z" stroke="#1E1E1E" strokeWidth="2"/>
                  </svg>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;