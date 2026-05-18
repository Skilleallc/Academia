import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface XPGainAnimationProps {
  amount: number;
  breakdown: string[];
  onComplete?: () => void;
}

export const XPGainAnimation: React.FC<XPGainAnimationProps> = ({
  amount, breakdown, onComplete,
}) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setShow(false);
      onComplete?.();
    }, 3000);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] pointer-events-none"
        >
          <div
            className="px-5 py-3 rounded-lg border shadow-2xl"
            style={{
              background: "rgba(10,10,18,0.92)",
              borderColor: "rgba(255,193,7,0.5)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 0 30px rgba(255,193,7,0.35)",
            }}
          >
            <div
              className="text-center mb-1"
              style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 24, color: "#FFC107", letterSpacing: 1 }}
            >
              +{amount} XP
            </div>
            <div className="text-center space-y-0.5">
              {breakdown.map((line, i) => (
                <div key={i} style={{ fontFamily: "monospace", fontSize: 10, color: "#AAAAD0" }}>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default XPGainAnimation;
