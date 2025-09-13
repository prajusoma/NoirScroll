"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="border-t border-border bg-bg/90 backdrop-blur-sm text-muted text-center py-6 mt-20"
    >
      <p className="text-sm">
        © {new Date().getFullYear()} MyParallax. Built with Next.js + Tailwind.
      </p>
    </motion.footer>
  );
}
