import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { makeWhatsAppUrl } from "@/lib/utils";

const WHATSAPP_URL = makeWhatsAppUrl("default");

export function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:shadow-[0_8px_40px_rgba(37,211,102,0.6)] transition-shadow duration-300 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Fale conosco no WhatsApp"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="flex items-center gap-2 px-4 py-4 sm:px-5 sm:py-4"
        animate={isHovered ? { paddingRight: "1.25rem", paddingLeft: "1.25rem" } : {}}
      >
        <MessageCircle className="h-8 w-8 animate-bounce group-hover:animate-none" />
        <motion.span
          className="font-semibold text-lg overflow-hidden whitespace-nowrap hidden sm:block"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: isHovered ? "auto" : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isHovered && <span className="ml-2">Fale Agora!</span>}
        </motion.span>
      </motion.div>
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
      </span>
    </motion.a>
  );
}
