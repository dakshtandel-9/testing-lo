import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

interface LazyLoaderProps {
  children: ReactNode;
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

const LazyLoader = ({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  className = "",
  once = true,
}: LazyLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { 
    once, 
    margin: "-100px 0px -100px 0px" 
  });

  const getInitialPosition = () => {
    switch (direction) {
      case "left":
        return { x: -100, y: 0, opacity: 0 };
      case "right":
        return { x: 100, y: 0, opacity: 0 };
      case "down":
        return { x: 0, y: -80, opacity: 0 };
      case "up":
      default:
        return { x: 0, y: 80, opacity: 0 };
    }
  };

  const variants = {
    hidden: getInitialPosition(),
    visible: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        duration,
        delay,
        ease: [0.25, 0.4, 0.25, 1], // Custom easing for smooth feel
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Staggered children animation
interface LazyStaggerProps {
  children: ReactNode;
  direction?: "left" | "right" | "up" | "down";
  staggerDelay?: number;
  className?: string;
}

export const LazyStagger = ({
  children,
  direction = "up",
  staggerDelay = 0.1,
  className = "",
}: LazyStaggerProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const getInitialPosition = () => {
    switch (direction) {
      case "left":
        return { x: -60, opacity: 0 };
      case "right":
        return { x: 60, opacity: 0 };
      case "down":
        return { y: -40, opacity: 0 };
      case "up":
      default:
        return { y: 40, opacity: 0 };
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  const itemVariants = {
    hidden: getInitialPosition(),
    visible: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.div key={index} variants={itemVariants}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
};

export default LazyLoader;
