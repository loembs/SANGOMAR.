import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 500);
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-center"
          >
            <img src="https://res.cloudinary.com/dlna2kuo1/image/upload/v1773743879/sangomar.logo-removebg-preview_zxjsmo.png" alt="logo" className="w-20 h-20" />
            <h1 className="font-display text-4xl md:text-6xl font-bold text-secondary-foreground tracking-wide">
              SANGOMAR
            </h1>
            <div className="mt-2 h-0.5 w-0 mx-auto bg-aqua animate-[expand_1s_0.5s_ease-out_forwards]" />
            <p className="mt-4 font-body text-sm tracking-[0.3em] text-teal uppercase opacity-0 animate-[fadeIn_0.5s_0.8s_ease-out_forwards]">
              Fishing SARL
            </p>
          </motion.div>
          <style>{`
            @keyframes expand { to { width: 120px; } }
            @keyframes fadeIn { to { opacity: 1; } }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
