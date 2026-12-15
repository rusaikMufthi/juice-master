"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={BRAND.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Juice Master LK on WhatsApp"
      initial={{ scale: 0.94, opacity: 1 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.25 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-[#16A34A] px-4 sm:px-5 text-white shadow-[0_12px_30px_rgba(22,163,74,0.38)] ring-4 ring-white transition-colors hover:bg-[#15803d]"
    >
      <MessageCircle className="h-6 w-6 shrink-0 fill-white/15" />
      <span className="hidden sm:inline text-sm font-bold tracking-tight">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
