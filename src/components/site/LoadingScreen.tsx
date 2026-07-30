"use client";

import { motion } from "framer-motion";
import { Logo } from "./Logo";

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: "none" }}
      transition={{ delay: 1, duration: 0.7 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black"
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-6"
      >
        <Logo />
        <div className="h-1 w-56 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="h-full w-28 bg-[var(--gold)]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
