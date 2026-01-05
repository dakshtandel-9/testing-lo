import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

const FinalCTASection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const bgY = useTransform(smoothProgress, [0, 1], [-80, 80]);
  const contentY = useTransform(smoothProgress, [0, 0.5], [60, 0]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1, 1.02]);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-primary to-accent relative overflow-hidden">
      {/* Parallax floating shapes */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        <div className="absolute top-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div style={{ y: contentY, scale }} className="text-center max-w-3xl mx-auto">
          {/* Heading - slides from LEFT */}
          <motion.h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6"
            initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}>
            Ready to Scale <span className="text-white/80">Your Growth?</span>
          </motion.h2>
          {/* Paragraph - slides from RIGHT */}
          <motion.p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto"
            initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}>
            Let's build a performance marketing strategy that delivers real results for your business.
          </motion.p>
          
          {/* Buttons - slides from LEFT */}
          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}>
            <Button size="lg" className="bg-background text-foreground hover:bg-background/90 font-semibold px-8">
              Get a Growth Plan <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8">
              <MessageCircle className="mr-2 w-5 h-5" /> Contact Us
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;
