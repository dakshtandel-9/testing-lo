import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const StatsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  });

  const bgY = useTransform(smoothProgress, [0, 1], [-50, 50]);
  const scaleX = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  const stats = [
    { value: 10, suffix: "+", label: "Years of Experience" },
    { value: 500, suffix: "+", label: "Campaigns Delivered" },
    { value: 50, suffix: "M+", label: "Users Reached" },
    { value: 4.9, suffix: "", label: "Client Rating", isDecimal: true },
  ];

  return (
    <motion.section 
      ref={sectionRef}
      className="bg-primary py-12 lg:py-16 relative overflow-hidden"
      style={{ scaleX }}
    >
      {/* Parallax background patterns */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{ y: bgY }}
      >
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-cyan-400/30 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className={`flex items-center gap-3 justify-center ${
                index < stats.length - 1 ? "lg:border-r lg:border-primary-foreground/20" : ""
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <CountUp 
                end={stat.value} 
                suffix={stat.suffix} 
                isInView={isInView}
                isDecimal={stat.isDecimal}
              />
              <span className="text-sm lg:text-base text-primary-foreground/80 leading-tight max-w-[80px]">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// Counter component with animation
const CountUp = ({ 
  end, 
  suffix, 
  isInView, 
  isDecimal = false 
}: { 
  end: number; 
  suffix: string; 
  isInView: boolean;
  isDecimal?: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <motion.span 
      className="text-4xl lg:text-5xl font-bold text-primary-foreground"
      initial={{ scale: 0.5 }}
      animate={isInView ? { scale: 1 } : {}}
      transition={{ duration: 0.5, type: "spring" }}
    >
      {isDecimal ? count.toFixed(1) : Math.floor(count)}{suffix}
    </motion.span>
  );
};

export default StatsSection;
