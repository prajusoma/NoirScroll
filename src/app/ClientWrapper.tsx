"use client";

import { useSmoothScroll } from "../hooks/useSmoothScroll";
import { ThemeProvider } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Navbar from "./components/Navbar"; // ✅ ensure correct path
import Footer from "./components/Footer";

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  useSmoothScroll();
  const pathname = usePathname();

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true}>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-bg text-text" // ✅ keeps content synced with global colors
        >
          <Navbar />
          <main className="pt-20">{children}</main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </ThemeProvider>
  );
}
