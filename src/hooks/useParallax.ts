import { useScroll, useTransform, MotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

// Basic parallax effect
export const useParallax = (distance: number = 100) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return { ref, y, opacity, scale, scrollYProgress };
};

// Parallax layer for background elements
export const useParallaxLayer = (
  scrollYProgress: MotionValue<number>,
  speed: number = 0.5
) => {
  return useTransform(scrollYProgress, [0, 1], [0, speed * 200]);
};

// Extreme parallax with multiple layers
export const useExtremeParallax = (intensity: number = 1) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Smoother spring physics
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Multiple parallax layers at different speeds
  const yFast = useTransform(smoothProgress, [0, 1], [-150 * intensity, 150 * intensity]);
  const yMedium = useTransform(smoothProgress, [0, 1], [-80 * intensity, 80 * intensity]);
  const ySlow = useTransform(smoothProgress, [0, 1], [-40 * intensity, 40 * intensity]);
  
  // X-axis parallax for horizontal movement
  const xLeft = useTransform(smoothProgress, [0, 1], [-100 * intensity, 100 * intensity]);
  const xRight = useTransform(smoothProgress, [0, 1], [100 * intensity, -100 * intensity]);
  
  // Rotation parallax
  const rotate = useTransform(smoothProgress, [0, 1], [-15 * intensity, 15 * intensity]);
  const rotateReverse = useTransform(smoothProgress, [0, 1], [15 * intensity, -15 * intensity]);
  
  // Scale effects
  const scaleUp = useTransform(smoothProgress, [0, 0.5, 1], [0.8, 1.1, 0.8]);
  const scaleDown = useTransform(smoothProgress, [0, 0.5, 1], [1.2, 1, 1.2]);
  
  // Opacity with fade zones
  const opacity = useTransform(smoothProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const opacityFast = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  
  // 3D perspective effects
  const perspective = useTransform(smoothProgress, [0, 0.5, 1], [800, 1200, 800]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [10, 0, -10]);
  const rotateY = useTransform(smoothProgress, [0, 0.5, 1], [-5, 0, 5]);

  return {
    ref,
    scrollYProgress: smoothProgress,
    // Vertical
    yFast,
    yMedium,
    ySlow,
    // Horizontal
    xLeft,
    xRight,
    // Rotation
    rotate,
    rotateReverse,
    // Scale
    scaleUp,
    scaleDown,
    // Opacity
    opacity,
    opacityFast,
    // 3D
    perspective,
    rotateX,
    rotateY,
  };
};

// Stagger children animation on scroll
export const useScrollReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.3"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  });

  const opacity = useTransform(smoothProgress, [0, 1], [0, 1]);
  const y = useTransform(smoothProgress, [0, 1], [100, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.9, 1]);

  return { ref, opacity, y, scale, scrollYProgress: smoothProgress };
};

// Floating parallax for decorative elements
export const useFloatingParallax = (
  scrollYProgress: MotionValue<number>,
  options: {
    yRange?: [number, number];
    xRange?: [number, number];
    rotateRange?: [number, number];
    scaleRange?: [number, number];
  } = {}
) => {
  const {
    yRange = [-50, 50],
    xRange = [-30, 30],
    rotateRange = [-10, 10],
    scaleRange = [0.9, 1.1],
  } = options;

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const x = useTransform(scrollYProgress, [0, 1], xRange);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [scaleRange[0], scaleRange[1], scaleRange[0]]);

  return { y, x, rotate, scale };
};

// Text reveal parallax
export const useTextReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.4"]
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]
  );

  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return { ref, clipPath, y, scrollYProgress };
};

// Counter animation trigger
export const useCounterTrigger = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "start 0.5"]
  });

  return { ref, scrollYProgress };
};
