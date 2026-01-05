import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    industry: "E-commerce (India)",
    objective: "Scale paid media while maintaining profitability",
    metrics: [
      { label: "ROAS", before: "1.8×", after: "3.2×" },
      { label: "CPA", before: "₹420", after: "₹290", change: "↓ 31%" },
    ],
    spend: "₹50L+ spend scaled",
    timeframe: "45 days",
    gradient: "from-primary/30 to-accent/20",
  },
  {
    industry: "Gaming App (SEA)",
    objective: "Reduce CPI and scale user acquisition",
    metrics: [
      { label: "CPI", before: "$2.40", after: "$1.39", change: "↓ 42%" },
      { label: "Installs", before: "50K", after: "150K", change: "3× growth" },
    ],
    spend: "$200K+ deployed",
    timeframe: "60 days",
    gradient: "from-accent/30 to-primary/20",
  },
  {
    industry: "Fintech (Multi-market)",
    objective: "Acquire compliant users across regulated markets",
    metrics: [
      { label: "CAC", before: "$18", after: "$11", change: "↓ 39%" },
      { label: "Users", before: "—", after: "500K+", change: "New markets" },
    ],
    spend: "15 markets scaled",
    timeframe: "90 days",
    gradient: "from-secondary/50 to-primary/20",
  },
];

interface CaseCardProps {
  study: typeof caseStudies[0];
  index: number;
  totalCards: number;
  scrollProgress: MotionValue<number>;
}

const CaseCard = ({ study, index, totalCards, scrollProgress }: CaseCardProps) => {
  const angleOffset = (index / totalCards) * Math.PI * 2;
  
  const rotation = useTransform(
    scrollProgress,
    [0, 1],
    [angleOffset, angleOffset - Math.PI * 2]
  );

  const x = useTransform(rotation, (r) => Math.sin(r) * 280);
  const y = useTransform(rotation, (r) => (1 - Math.cos(r)) * 30);
  const scale = useTransform(rotation, (r) => {
    const normalizedCos = (Math.cos(r) + 1) / 2;
    return 0.65 + normalizedCos * 0.35;
  });
  const opacity = useTransform(rotation, (r) => {
    const normalizedCos = (Math.cos(r) + 1) / 2;
    return 0.4 + normalizedCos * 0.6;
  });
  const zIndex = useTransform(rotation, (r) => {
    return Math.round((Math.cos(r) + 1) * 50);
  });
  const rotateY = useTransform(rotation, (r) => Math.sin(r) * -25);

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        opacity,
        zIndex,
        rotateY,
      }}
      className="absolute w-[280px] sm:w-[320px] md:w-[360px]"
    >
      <div
        className={`bg-gradient-to-br ${study.gradient} backdrop-blur-xl border border-border/50 rounded-3xl overflow-hidden shadow-2xl`}
      >
        {/* Top visual section - Phone-like mockup */}
        <div className="w-full h-36 md:h-44 bg-gradient-to-br from-card via-card/90 to-card/80 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(var(--primary-rgb),0.1),transparent_70%)]" />
          <div className="relative z-10 text-center">
            <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {study.metrics[0].after}
            </span>
            <p className="text-sm text-muted-foreground mt-1">{study.metrics[0].label}</p>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-primary/40" />
          <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-accent/40" />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-16 h-1 rounded-full bg-border/50" />
        </div>

        {/* Content section */}
        <div className="p-5 md:p-6 bg-card/95">
          {/* Industry Badge */}
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary/15 text-primary rounded-full">
              {study.industry}
            </span>
          </div>

          {/* Objective */}
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-4 leading-snug">
            {study.objective}
          </h3>

          {/* Metrics */}
          <div className="space-y-2 mb-4">
            {study.metrics.slice(1).map((metric) => (
              <div key={metric.label} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">
                  {metric.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground line-through">
                    {metric.before}
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    {metric.after}
                  </span>
                  {metric.change && (
                    <span className="text-xs font-semibold text-green-500">
                      {metric.change}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-border/30">
            <div>
              <span className="text-sm font-medium text-foreground">{study.spend}</span>
              <p className="text-xs text-muted-foreground">{study.timeframe}</p>
            </div>
            <button className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors group">
              Details <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const CaseStudiesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section 
      ref={containerRef} 
      className="relative bg-background"
      style={{ height: `${100 + caseStudies.length * 100}vh` }}
    >
      {/* Sticky container that locks during scroll */}
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-8">
          {/* Header */}
          <motion.div className="text-center mb-8 md:mb-12">
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight" 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
            >
              Real Results. <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent inline-block pb-1">Real Growth.</span>
            </motion.h2>
            <motion.p 
              className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto" 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: 0.1, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            >
              Performance-driven campaigns that deliver measurable outcomes
            </motion.p>
          </motion.div>

          {/* Circular Cards Container */}
          <div 
            className="relative h-[450px] md:h-[550px] flex items-center justify-center"
            style={{ perspective: "1200px" }}
          >
            {caseStudies.map((study, index) => (
              <CaseCard
                key={study.industry}
                study={study}
                index={index}
                totalCards={caseStudies.length}
                scrollProgress={smoothProgress}
              />
            ))}
          </div>

          {/* Scroll indicator */}
          <motion.div 
            className="flex justify-center mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex items-start justify-center p-1">
                <motion.div 
                  className="w-1.5 h-2.5 bg-primary rounded-full"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <span>Scroll to explore</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
