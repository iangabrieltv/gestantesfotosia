import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Camera } from "lucide-react";

export function BeforeAfterVisual() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(true);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate AI processing loading
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsProcessing(false), 500);
          return 100;
        }
        return p + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isDragging) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handleTouchDown = (e: React.TouchEvent) => {
    setIsDragging(true);
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging) handleMove(e.touches[0].clientX);
    };

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchend', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isDragging]);

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
      <div 
        ref={containerRef}
        className="relative w-full aspect-[4/5] sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border-4 sm:border-8 border-white group select-none touch-none cursor-ew-resize"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchDown}
      >
        
        {/* BEFORE SIDE (Background) */}
        <div className="absolute inset-0 w-full h-full bg-stone-200">
          <img 
            src={`${import.meta.env.BASE_URL}images/before.png`} 
            alt="Foto antes" 
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute top-4 left-4 bg-white/80 backdrop-blur text-stone-600 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full shadow-sm z-10 flex items-center gap-2">
            <Camera className="w-3 h-3" />
            Antes
          </div>
        </div>

        {/* AFTER SIDE (Foreground clipped) */}
        <div 
          className="absolute inset-0 h-full bg-primary/10 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <div className="absolute inset-0 w-full h-full" style={{ width: '100vw', maxWidth: containerRef.current?.offsetWidth || 1000 }}>
            <img 
              src={`${import.meta.env.BASE_URL}images/after-garden.png`} 
              alt="Foto depois" 
              className="w-full h-full object-cover"
              style={{ width: containerRef.current?.offsetWidth || '100%' }}
              draggable={false}
            />
          </div>
          
          <div className="absolute top-4 left-4 bg-primary text-white text-xs sm:text-sm font-semibold px-3 py-1 rounded-full shadow-md flex items-center gap-1 z-10">
            <Sparkles className="w-3 h-3" />
            Depois
          </div>
        </div>

        {/* Center Divider line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white/90 shadow-[0_0_10px_rgba(0,0,0,0.3)] z-20"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          {/* Decorative slider handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center border border-stone-200 cursor-grab active:cursor-grabbing">
            <div className="flex gap-1">
              <div className="w-1 h-3 bg-stone-300 rounded-full" />
              <div className="w-1 h-3 bg-stone-300 rounded-full" />
            </div>
          </div>
        </div>

        {/* Loading Overlay */}
        <AnimatePresence>
          {isProcessing && (
            <motion.div 
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm text-white p-6"
            >
              <Sparkles className="w-12 h-12 text-primary mb-4 animate-pulse" />
              <h3 className="text-xl font-display font-semibold mb-6">IA Processando...</h3>
              <div className="w-full max-w-xs h-2 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-2 text-sm text-white/70">{progress}% concluído</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {!isProcessing && (
        <p className="text-center text-sm text-muted-foreground animate-pulse">
          Arraste para os lados para ver a mágica ✨
        </p>
      )}
    </div>
  );
}
