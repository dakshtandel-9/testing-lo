import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

const FooterCTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const bgY = useTransform(smoothProgress, [0, 1], [-30, 30]);

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  const footerLinks = {
    Product: ["Features", "Pricing", "Integrations", "API"],
    Company: ["About", "Blog", "Careers", "Press"],
    Resources: ["Documentation", "Help Center", "Community", "Contact"],
    Legal: ["Privacy", "Terms", "Security", "Cookies"],
  };

  const linkCategories = Object.entries(footerLinks);

  return (
    <footer ref={sectionRef} className="relative bg-white overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/3 rounded-full blur-3xl" />
      </motion.div>

      {/* Footer Links Section */}
      <section className="border-t border-gray-100 py-12 lg:py-16 relative z-10">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand Column - slides in from LEFT */}
            <motion.div
              className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0"
              initial={{ opacity: 0, x: -80 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <div className="flex items-center gap-2 mb-4">
                <motion.div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center" whileHover={{ scale: 1.1, rotate: 5 }}>
                  <span className="text-primary-foreground font-bold text-sm">S</span>
                </motion.div>
                <span className="text-xl font-bold text-foreground">SpriteAds</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                Building sustainable growth together with the power of data-driven digital advertising.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.15, y: -3 }}
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Link Columns - alternating directions */}
            {linkCategories.map(([category, links], colIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: colIndex % 2 === 0 ? 60 : -60 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + colIndex * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
              >
                <h3 className="font-semibold text-foreground mb-4">{category}</h3>
                <ul className="space-y-3">
                  {links.map((link, linkIndex) => (
                    <motion.li
                      key={link}
                      initial={{ opacity: 0, x: colIndex % 2 === 0 ? 30 : -30 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.2 + colIndex * 0.1 + linkIndex * 0.05 }}
                    >
                      <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                        {link}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Bar - slides in from bottom */}
      <motion.section
        className="border-t border-gray-100 py-6 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} SpriteAds Technologies LLP. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((text, i) => (
                <motion.a
                  key={text}
                  href="#"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  {text}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </footer>
  );
};

export default FooterCTA;
