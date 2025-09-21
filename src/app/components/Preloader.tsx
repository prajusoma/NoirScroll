"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onFinish }: { onFinish: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count < 100) {
      const timer = setTimeout(() => setCount(count + 1), 50); // speed
      return () => clearTimeout(timer);
    } else {
      setTimeout(onFinish, 500); // fade out after 100
    }
  }, [count, onFinish]);

  return (
    <AnimatePresence>
      {count < 101 && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1 } }}
        >
          {/* Background LOADING shuffle */}
          <motion.div
            className="absolute text-[15vw] font-bold text-gray-800 opacity-20"
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            LOADING
          </motion.div>

          {/* Foreground counter */}
          <motion.span
            key={count}
            className="text-[12vw] font-extrabold bg-gradient-to-r from-gray-200 via-gray-400 to-gray-600 bg-clip-text text-transparent drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]"
            initial={{ scale: 0.9, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {count.toString().padStart(2, "0")}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
