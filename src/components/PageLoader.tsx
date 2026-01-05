import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/spriteads-logo.jpg";

interface PageLoaderProps {
  isLoading: boolean;
  progress?: number;
  total?: number;
}

const PageLoader = ({ isLoading, progress = 0, total = 1 }: PageLoaderProps) => {
  const percentage = total > 0 ? Math.round((progress / total) * 100) : 0;
  
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center gap-6">
            {/* Logo with pulse animation */}
            <motion.div
              className="relative"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <img 
                src={logo} 
                alt="SpriteAds" 
                className="w-20 h-20 rounded-xl object-contain"
              />
              
              {/* Glowing ring around logo */}
              <motion.div
                className="absolute inset-0 rounded-xl border-2 border-secondary"
                animate={{ 
                  boxShadow: [
                    "0 0 0 0 hsl(var(--secondary) / 0.4)",
                    "0 0 0 15px hsl(var(--secondary) / 0)",
                    "0 0 0 0 hsl(var(--secondary) / 0)"
                  ]
                }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
              />
            </motion.div>

            {/* Progress bar */}
            <div className="w-48 h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>

            {/* Loading text with percentage */}
            <motion.p
              className="text-sm text-muted-foreground font-medium tracking-wider"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              Loading assets... {percentage}%
            </motion.p>
          </div>

          {/* Decorative background elements */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-primary/5 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
