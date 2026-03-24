import { motion } from "framer-motion";
import { Sparkles, Camera } from "lucide-react";

export function BeforeAfterVisual() {
  return (
    <div className="relative w-full max-w-2xl mx-auto aspect-[4/3] sm:aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border-8 border-white group">
      
      {/* Container */}
      <div className="absolute inset-0 flex">
        
        {/* BEFORE SIDE */}
        <div className="relative w-1/2 h-full bg-gradient-to-br from-stone-200 to-stone-300 flex flex-col items-center justify-center p-4 border-r border-white/50">
          <div className="absolute top-4 left-4 bg-white/80 backdrop-blur text-stone-600 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full shadow-sm">
            Antes
          </div>
          <Camera className="w-12 h-12 text-stone-400 mb-4 opacity-50" />
          <p className="text-stone-500 text-sm text-center max-w-[150px]">
            Foto simples do celular
          </p>
          
          {/* Subtle silhouette suggestion using CSS shapes */}
          <div className="absolute bottom-0 w-32 h-48 bg-stone-400/20 rounded-t-[100px] blur-xl blur-sm" />
        </div>

        {/* AFTER SIDE */}
        <div className="relative w-1/2 h-full bg-gradient-to-br from-rose-100 via-primary/30 to-amber-100 flex flex-col items-center justify-center p-4 overflow-hidden">
          <div className="absolute top-4 right-4 bg-primary text-white text-xs sm:text-sm font-semibold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Depois
          </div>
          
          {/* Golden glow effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_70%)] mix-blend-overlay" />
          
          <Sparkles className="w-16 h-16 text-primary mb-4 opacity-80 animate-pulse" />
          <p className="text-primary-foreground/90 font-display text-lg text-center drop-shadow-md z-10">
            Estúdio Luxuoso
          </p>

          {/* Glowing silhouette suggestion */}
          <div className="absolute bottom-0 w-40 h-56 bg-gradient-to-t from-primary/40 to-transparent rounded-t-[120px] blur-md" />
        </div>
      </div>

      {/* Center Divider line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/80 transform -translate-x-1/2 z-20 shadow-[0_0_15px_rgba(255,255,255,1)]" />
      
      {/* Decorative slider handle (visual only) */}
      <div className="absolute left-1/2 top-1/2 w-8 h-8 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 z-30 shadow-lg flex items-center justify-center border-2 border-primary/20">
        <div className="w-4 h-4 rounded-full bg-primary/50" />
      </div>

      {/* Shine overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent z-40"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ 
          repeat: Infinity, 
          duration: 3, 
          ease: "easeInOut",
          repeatDelay: 2
        }}
      />
    </div>
  );
}
