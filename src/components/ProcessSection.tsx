import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

import processVideo from "@/assets/process-video.mp4";

const ProcessSection = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  });

  // Parallax effects
  const bgOrb1Y = useTransform(smoothProgress, [0, 1], [-100, 100]);
  const bgOrb2Y = useTransform(smoothProgress, [0, 1], [100, -100]);
  const contentY = useTransform(smoothProgress, [0, 0.5, 1], [50, 0, -50]);
  const videoY = useTransform(smoothProgress, [0, 0.5, 1], [-30, 0, 30]);
  const lineScale = useTransform(smoothProgress, [0, 0.5], [0.3, 1]);

  const steps = [
    {
      number: "01",
      title: "Strategy & Research",
      description: "Audience insights, funnel design, KPI definition.",
      accent: "from-primary/20 to-primary/5",
      video: processVideo,
    },
    {
      number: "02",
      title: "Media Planning & Setup",
      description: "Platform selection, creatives, tracking & attribution.",
      accent: "from-cyan-500/20 to-cyan-500/5",
      video: processVideo,
    },
    {
      number: "03",
      title: "Optimize & Scale",
      description: "Live optimization, testing, budget control, scaling winners.",
      accent: "from-primary/20 to-cyan-500/10",
      video: processVideo,
    },
    {
      number: "04",
      title: "Reporting & Insights",
      description: "Real-time dashboards, transparency, continuous improvement.",
      accent: "from-cyan-500/20 to-primary/5",
      video: processVideo,
    },
  ];

  return (
    <section ref={sectionRef} className="py-14 lg:py-20 bg-background relative overflow-hidden">
      {/* Parallax background elements */}
      <motion.div 
        className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
        style={{ y: bgOrb1Y }}
      />
      <motion.div 
        className="absolute bottom-1/4 -right-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"
        style={{ y: bgOrb2Y }}
      />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header with parallax - slides from RIGHT */}
        <motion.div 
          className="text-center mb-10"
          style={{ y: useTransform(smoothProgress, [0, 0.3], [30, 0]) }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full mb-4"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Our Process</span>
          </motion.div>
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold text-foreground mb-3"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          >
            The System Behind{" "}
            <span className="gradient-text">Your Growth</span>
          </motion.h2>
          <motion.p 
            className="text-base text-muted-foreground max-w-xl mx-auto"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
          >
            A proven, data-driven methodology that transforms ad spend into measurable results.
          </motion.p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
          {/* Left: Steps with flow indicators - slides from LEFT */}
          <motion.div 
            className="w-full lg:w-1/2 order-2 lg:order-1"
            style={{ y: contentY }}
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="relative">
              {/* Vertical flow line with parallax */}
              <motion.div 
                className="absolute left-[22px] top-10 bottom-10 w-0.5 bg-gradient-to-b from-primary via-cyan-500 to-primary/30 hidden lg:block origin-top"
                style={{ scaleY: lineScale }}
              />
              
              <div className="space-y-3">
                {steps.map((step, index) => (
                  <motion.button
                    key={step.number}
                    onClick={() => setActiveStep(index)}
                    className={`w-full text-left relative pl-14 pr-8 py-6 rounded-2xl transition-all duration-500 cursor-pointer group ${
                      activeStep === index
                        ? `bg-gradient-to-r ${step.accent} shadow-lg shadow-primary/10`
                        : "hover:bg-muted/50"
                    }`}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15, duration: 0.5 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 8, transition: { duration: 0.2 } }}
                  >
                    {/* Step indicator dot */}
                    <motion.div 
                      className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        activeStep === index 
                          ? "bg-primary border-primary shadow-lg shadow-primary/50" 
                          : activeStep > index 
                            ? "bg-cyan-500 border-cyan-500" 
                            : "bg-background border-muted-foreground/30"
                      }`}
                      whileHover={{ scale: 1.2 }}
                    >
                      {activeStep === index && (
                        <motion.div
                          className="absolute inset-0 rounded-full bg-primary"
                          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                    </motion.div>

                    {/* Arrow indicator for active */}
                    {activeStep === index && (
                      <motion.div
                        className="absolute right-5 top-1/2 -translate-y-1/2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight className="w-6 h-6 text-primary" />
                      </motion.div>
                    )}

                    <div className="flex items-start gap-4">
                      <span
                        className={`text-sm font-bold transition-all duration-300 ${
                          activeStep === index 
                            ? "text-primary" 
                            : activeStep > index 
                              ? "text-cyan-500" 
                              : "text-muted-foreground/40"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <h3
                          className={`text-lg font-semibold transition-colors duration-300 ${
                            activeStep === index ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p
                          className={`text-base mt-1 transition-colors duration-300 ${
                            activeStep === index ? "text-muted-foreground" : "text-muted-foreground/50"
                          }`}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Flow progress indicator */}
              <div className="mt-6 flex items-center justify-center gap-2">
                {steps.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      activeStep === index 
                        ? "w-8 bg-primary" 
                        : activeStep > index 
                          ? "w-4 bg-cyan-500" 
                          : "w-4 bg-muted-foreground/20"
                    }`}
                    whileHover={{ scale: 1.2 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Video with parallax - slides from RIGHT */}
          <motion.div 
            className="w-full lg:w-1/2 order-1 lg:order-2"
            style={{ y: videoY }}
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <motion.div 
              className="relative max-w-xl mx-auto"
              animate={{
                boxShadow: activeStep === 0 
                  ? "0 0 60px -15px hsl(var(--primary) / 0.3)"
                  : activeStep === 1 
                    ? "0 0 60px -15px hsl(188 85% 55% / 0.3)"
                    : activeStep === 2
                      ? "0 0 60px -15px hsl(var(--primary) / 0.25)"
                      : "0 0 60px -15px hsl(188 85% 55% / 0.25)"
              }}
              transition={{ duration: 0.5 }}
            >
              {/* Reactive glow border */}
              <motion.div 
                className={`absolute -inset-1 rounded-2xl bg-gradient-to-r transition-all duration-500 ${
                  activeStep === 0 
                    ? "from-primary/40 to-cyan-500/20" 
                    : activeStep === 1 
                      ? "from-cyan-500/40 to-primary/20"
                      : activeStep === 2
                        ? "from-primary/30 to-cyan-500/30"
                        : "from-cyan-500/30 to-primary/30"
                } blur-sm`}
                animate={{ rotate: [0, 1, -1, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              
              <AnimatePresence mode="wait">
                <motion.video
                  key={activeStep}
                  className="relative w-full max-w-sm sm:max-w-md aspect-square object-cover rounded-2xl mx-auto"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotateY: 10 }}
                  transition={{ duration: 0.4 }}
                >
                  <source src={steps[activeStep].video} type="video/mp4" />
                </motion.video>
              </AnimatePresence>

              {/* Step indicator overlay */}
              <motion.div
                className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-sm rounded-xl px-4 py-3 border border-border/50"
                key={activeStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">{steps[activeStep].number}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{steps[activeStep].title}</p>
                    <p className="text-xs text-muted-foreground">Active Phase</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
