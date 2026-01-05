import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { TrendingUp, TrendingDown, CheckCircle, ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import appsGamingIcon from "@/assets/industry-apps-gaming.gif";
import ecommerceIcon from "@/assets/industry-ecommerce.gif";
import fintechIcon from "@/assets/industry-fintech.gif";
import edtechIcon from "@/assets/industry-edtech.gif";
import travelIcon from "@/assets/industry-travel.gif";
import d2cIcon from "@/assets/industry-d2c.gif";

const industries = [
  { icon: appsGamingIcon, name: "Apps & Gaming", description: "UA campaigns that drive installs and retention", metric: "↓ CPI by 28%", metricType: "down" as const, details: { platforms: ["Meta Ads", "Google UAC", "Unity Ads", "ironSource"], funnelType: "Install → Engage → Retain", kpis: ["Cost Per Install", "Day 7 Retention", "ARPU"] } },
  { icon: ecommerceIcon, name: "E-commerce", description: "ROAS-focused performance marketing for online stores", metric: "↑ Avg 3.2x ROAS", metricType: "up" as const, details: { platforms: ["Meta Ads", "Google Shopping", "TikTok Ads", "Pinterest"], funnelType: "Discover → Browse → Purchase", kpis: ["ROAS", "CAC", "AOV"] } },
  { icon: fintechIcon, name: "Fintech", description: "Compliant growth strategies for financial apps", metric: "KYC-approved funnels", metricType: "check" as const, details: { platforms: ["Google Ads", "LinkedIn", "Programmatic DSPs"], funnelType: "Awareness → Sign-up → KYC → Activation", kpis: ["Cost Per KYC", "Activation Rate", "LTV"] } },
  { icon: edtechIcon, name: "EdTech", description: "Student acquisition at scale", metric: "↓ CPL by 35%", metricType: "down" as const, details: { platforms: ["Meta Ads", "Google Ads", "YouTube", "LinkedIn"], funnelType: "Awareness → Lead → Demo → Enroll", kpis: ["Cost Per Lead", "Demo Rate", "Enrollment Rate"] } },
  { icon: travelIcon, name: "Travel", description: "Booking-focused campaigns worldwide", metric: "↑ 2.8x Booking Rate", metricType: "up" as const, details: { platforms: ["Google Ads", "Meta Ads", "OTAs", "Native Ads"], funnelType: "Search → Compare → Book", kpis: ["Cost Per Booking", "ROAS", "Repeat Rate"] } },
  { icon: d2cIcon, name: "D2C", description: "Direct-to-consumer brand growth", metric: "↑ 45% MoM Growth", metricType: "up" as const, details: { platforms: ["Meta Ads", "TikTok", "Influencer", "Email"], funnelType: "Discover → Trial → Subscribe", kpis: ["CAC", "LTV:CAC", "Subscription Rate"] } },
];

const IndustriesSection = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const bgY = useTransform(smoothProgress, [0, 1], [-80, 80]);

  const toggleExpand = (index: number) => setExpandedIndex(expandedIndex === index ? null : index);

  const MetricIcon = ({ type }: { type: "up" | "down" | "check" }) => {
    if (type === "up") return <TrendingUp className="w-3.5 h-3.5" />;
    if (type === "down") return <TrendingDown className="w-3.5 h-3.5" />;
    return <CheckCircle className="w-3.5 h-3.5" />;
  };

  return (
    <section ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header - slides in from RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Industries <span className="text-primary">We Serve</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We work with businesses like yours across diverse verticals
          </p>
        </motion.div>

        {/* Cards grid - alternating LEFT and RIGHT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
              whileHover={{ y: -5, boxShadow: "0 15px 30px -10px hsl(var(--primary) / 0.1)" }}
              className="group"
            >
              <div onClick={() => toggleExpand(index)} className="cursor-pointer p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <motion.div className="w-14 h-14 shrink-0 flex items-center justify-center" whileHover={{ scale: 1.1, rotate: 5 }}>
                    <img src={industry.icon} alt={industry.name} className="w-12 h-12 object-contain" />
                  </motion.div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-foreground">{industry.name}</h3>
                      <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${expandedIndex === index ? "rotate-180" : ""}`} />
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{industry.description}</p>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${industry.metricType === "up" ? "bg-green-500/10 text-green-500" : industry.metricType === "down" ? "bg-blue-500/10 text-blue-500" : "bg-primary/10 text-primary"}`}>
                      <MetricIcon type={industry.metricType} />
                      {industry.metric}
                    </div>
                  </div>
                </div>
                <AnimatePresence>
                  {expandedIndex === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <div className="mt-5 pt-5 border-t border-border/50 space-y-4">
                        <div><p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Platforms Used</p><div className="flex flex-wrap gap-2">{industry.details.platforms.map((p) => <span key={p} className="px-2.5 py-1 bg-muted rounded-md text-xs text-foreground">{p}</span>)}</div></div>
                        <div><p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Funnel Type</p><p className="text-sm text-foreground">{industry.details.funnelType}</p></div>
                        <div><p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">KPIs Optimized</p><div className="flex flex-wrap gap-2">{industry.details.kpis.map((k) => <span key={k} className="px-2.5 py-1 bg-primary/10 rounded-md text-xs text-primary font-medium">{k}</span>)}</div></div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA - slides in from LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          className="mt-12 text-center"
        >
          <div className="inline-block p-6 rounded-2xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border/50">
            <p className="text-lg text-foreground mb-1">Don't see your industry?</p>
            <p className="text-muted-foreground mb-4">We adapt fast — let's talk.</p>
            <Button className="gap-2 group">Get a Custom Growth Plan <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IndustriesSection;
