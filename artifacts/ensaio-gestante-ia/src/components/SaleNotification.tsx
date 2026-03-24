import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";

const purchases = [
  { name: "Juliana M.", city: "SP", plan: "Plano Ouro", planColor: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", initial: "J", avatarBg: "bg-amber-100 text-amber-700", time: "agora mesmo" },
  { name: "Fernanda R.", city: "RJ", plan: "Plano Prata", planColor: "text-slate-500", bg: "bg-slate-50", border: "border-slate-200", initial: "F", avatarBg: "bg-slate-100 text-slate-600", time: "há 1 minuto" },
  { name: "Camila S.", city: "BH", plan: "Plano Ouro", planColor: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", initial: "C", avatarBg: "bg-amber-100 text-amber-700", time: "há 2 minutos" },
  { name: "Bianca T.", city: "Curitiba", plan: "Plano Ouro", planColor: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", initial: "B", avatarBg: "bg-amber-100 text-amber-700", time: "há 3 minutos" },
  { name: "Larissa P.", city: "Fortaleza", plan: "Plano Bronze", planColor: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200", initial: "L", avatarBg: "bg-orange-100 text-orange-700", time: "há 5 minutos" },
  { name: "Renata O.", city: "Porto Alegre", plan: "Plano Ouro", planColor: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", initial: "R", avatarBg: "bg-amber-100 text-amber-700", time: "agora mesmo" },
  { name: "Patrícia L.", city: "Recife", plan: "Plano Prata", planColor: "text-slate-500", bg: "bg-slate-50", border: "border-slate-200", initial: "P", avatarBg: "bg-slate-100 text-slate-600", time: "há 1 minuto" },
];

// Each notification stays visible for 5s, then fades out for 0.6s, then next appears
const DISPLAY_DURATION = 5000;
const EXIT_DURATION = 600;

export function SaleNotification() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showDelay = setTimeout(() => setVisible(true), 4000);
    return () => clearTimeout(showDelay);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % purchases.length);
        setVisible(true);
      }, EXIT_DURATION);
    }, DISPLAY_DURATION + EXIT_DURATION);
    return () => clearInterval(interval);
  }, [visible]);

  const purchase = purchases[currentIndex];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: -80, y: 10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -80, y: 10 }}
          transition={{ type: "spring", stiffness: 280, damping: 30 }}
          className={`fixed bottom-28 left-4 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl shadow-lg border ${purchase.bg} ${purchase.border} max-w-[260px] sm:max-w-xs`}
        >
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${purchase.avatarBg}`}>
            {purchase.initial}
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground leading-tight">{purchase.time}</p>
            <p className="text-sm font-semibold text-foreground leading-tight truncate">
              {purchase.name} <span className="font-normal text-muted-foreground">de {purchase.city}</span>
            </p>
            <p className="text-xs font-bold leading-tight flex items-center gap-1">
              <ShoppingBag className="w-3 h-3 shrink-0" />
              <span className={purchase.planColor}>comprou o {purchase.plan}</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
