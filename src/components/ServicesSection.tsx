import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Target, Megaphone, TrendingUp, Settings, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Mail,
    title: "Performance Marketing",
    description: "Data-driven CPI, CPA & CPC campaigns that deliver measurable results.",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    icon: Megaphone,
    title: "Paid Advertising",
    description: "Strategic ad placements across Google, Meta, TikTok & programmatic networks.",
    color: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    icon: TrendingUp,
    title: "User Acquisition",
    description: "Scale your app installs and user base across global markets efficiently.",
    color: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Real-time dashboards and insights to optimize campaign performance.",
    color: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    icon: Target,
    title: "Branding & Creative",
    description: "Compelling creatives and brand strategies that resonate with audiences.",
    color: "bg-pink-100",
    iconColor: "text-pink-600",
  },
  {
    icon: Settings,
    title: "Campaign Optimization",
    description: "Continuous A/B testing and optimization to maximize your ROI.",
    color: "bg-cyan-100",
    iconColor: "text-cyan-600",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="inline-block w-8 h-px bg-foreground"></span>
            <span className="text-sm font-medium uppercase tracking-wider text-foreground">
              Our services
            </span>
            <span className="inline-block w-8 h-px bg-foreground"></span>
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            High-impact services to help your business
          </motion.h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.a
              key={service.title}
              href="#"
              className="group block p-8 bg-card rounded-2xl border border-border hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-6`}>
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex items-center text-foreground font-medium group-hover:gap-3 transition-all duration-300">
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button className="bg-primary text-primary-foreground rounded-full px-8 h-12 font-medium">
            Get in touch
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button variant="outline" className="rounded-full px-8 h-12 font-medium border-border">
            All services
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;