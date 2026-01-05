import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import globalVideo from "@/assets/why-choose-global.mp4";
import performanceVideo from "@/assets/why-choose-performance.mp4";
import analyticsVideo from "@/assets/why-choose-analytics.mp4";
import infrastructureVideo from "@/assets/why-choose-infrastructure.mp4";
import teamworkVideo from "@/assets/why-choose-teamwork.mp4";

const differentiators = [
  {
    video: globalVideo,
    title: "Global OEM & DSP Inventory",
    description: "Direct OEM & DSP access across 200+ countries, enabling lower CPMs and higher fill rates than open exchanges.",
    metric: "200+ countries",
  },
  {
    video: performanceVideo,
    title: "Performance-First Mindset",
    description: "Campaigns optimized against ROAS, CPA, and LTV — not impressions or clicks.",
    metric: "ROI-focused",
  },
  {
    video: analyticsVideo,
    title: "Transparent Reporting",
    description: "Real-time dashboards with campaign-level ROAS, CPI, CPA, and cohort tracking.",
    metric: "Real-time data",
  },
  {
    video: infrastructureVideo,
    title: "Scalable Infrastructure",
    description: "Infrastructure tested at 50M+ monthly impressions without delivery or latency issues.",
    metric: "50M+ impressions/mo",
  },
  {
    video: teamworkVideo,
    title: "Dedicated Account Teams",
    description: "Dedicated strategists with weekly optimization calls and proactive testing plans.",
    metric: "Weekly syncs",
  },
];

const WhyChooseUsSection = () => {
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
  const bgY = useTransform(smoothProgress, [0, 1], [-100, 100]);
  const headerY = useTransform(smoothProgress, [0, 0.3], [60, 0]);
  const cardsY = useTransform(smoothProgress, [0, 0.5], [100, 0]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [5, 0, -5]);

  return (
    <section ref={sectionRef} className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Parallax background elements */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY }}
      >
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-primary/3 to-cyan-500/3 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header - slides from LEFT */}
        <motion.div
          style={{ y: headerY, rotateX }}
          className="text-center mb-12 perspective-1000"
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          >
            Why Choose <span className="text-primary">SpriteAds?</span>
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.4, 0.25, 1] }}
          >
            What sets us apart from the rest
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
          style={{ y: cardsY }}
        >
          {/* Cards - alternating LEFT and RIGHT */}
          {differentiators.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
              viewport={{ once: true }}
              whileHover={{
                y: -10, 
                scale: 1.02,
                boxShadow: "0 25px 50px -15px hsl(var(--primary) / 0.2)"
              }}
              className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-background/50 backdrop-blur-sm border border-border/50 cursor-pointer transition-colors hover:border-primary/40"
            >
              <motion.div 
                className="w-24 h-24 rounded-xl overflow-hidden"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <video
                  src={item.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                </div>
                <motion.span 
                  className="inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  {item.metric}
                </motion.span>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
