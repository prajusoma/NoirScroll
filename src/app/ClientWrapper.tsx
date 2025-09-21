"use client";

import { useState } from "react";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import { ThemeProvider } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  useSmoothScroll();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      {!loading && (
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-bg text-text min-h-screen flex flex-col"
          >
            <Navbar />
            <main className="flex-1 pt-20">{children}</main>
            <Footer />
          </motion.div>
        </AnimatePresence>
      )}
    </ThemeProvider>
  );
}
