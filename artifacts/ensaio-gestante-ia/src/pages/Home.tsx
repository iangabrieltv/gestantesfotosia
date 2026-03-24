import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, CheckCircle2, Heart, Sparkles, Clock, ShieldCheck, Zap, Camera, Check, Users, ImageIcon, AlertTriangle } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SaleNotification } from "@/components/SaleNotification";
import { BeforeAfterVisual } from "@/components/BeforeAfterVisual";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const AnimatedNumber = ({ end, duration = 2, suffix = "" }: { end: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString('pt-BR')}{suffix}</span>;
};

const TypingText = ({ text }: { text: string }) => {
  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        visible: { transition: { staggerChildren: 0.1 } },
        hidden: {}
      }}
    >
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  
  const [viewers, setViewers] = useState(23);

  useEffect(() => {
    const interval = setInterval(() => {
      setViewers(prev => Math.max(15, Math.min(35, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary/20">
      
      <FloatingWhatsApp />
      <SaleNotification />

      {/* TOP BAR */}
      <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-2 px-4 text-center text-xs sm:text-sm font-medium flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 shadow-md z-50 relative">
        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Oferta de Lançamento: 50% OFF por tempo limitado!</span>
        <span className="hidden sm:inline">|</span>
        <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> Pagamento 100% seguro via Pix</span>
      </div>

      {/* HERO SECTION */}
      <section className="relative pt-16 pb-24 px-4 sm:px-6 lg:px-8">
        {/* Background Decorative Image with Parallax */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 -z-10 opacity-30"
        >
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Fundo abstrato luxuoso"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto mb-12 relative"
          >
            {/* Floating Badges */}
            <motion.div variants={floatingAnimation} initial="initial" animate="animate" className="absolute -left-4 sm:left-4 top-10 sm:top-20 bg-white/90 backdrop-blur shadow-lg border border-primary/10 rounded-full px-4 py-2 flex items-center gap-2 text-sm font-medium z-10 hidden md:flex">
              <Star className="w-4 h-4 text-accent fill-current" /> Alta Qualidade
            </motion.div>
            <motion.div variants={floatingAnimation} initial="initial" animate="animate" style={{ animationDelay: '1s' }} className="absolute -right-4 sm:right-4 top-20 sm:top-32 bg-white/90 backdrop-blur shadow-lg border border-primary/10 rounded-full px-4 py-2 flex items-center gap-2 text-sm font-medium z-10 hidden md:flex">
              <ShieldCheck className="w-4 h-4 text-green-500" /> Seguro
            </motion.div>
            <motion.div variants={floatingAnimation} initial="initial" animate="animate" style={{ animationDelay: '2s' }} className="absolute left-10 bottom-0 bg-white/90 backdrop-blur shadow-lg border border-primary/10 rounded-full px-4 py-2 flex items-center gap-2 text-sm font-medium z-10 hidden md:flex">
              <Zap className="w-4 h-4 text-yellow-500 fill-current" /> Rápido
            </motion.div>

            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              <Sparkles className="w-4 h-4" />
              <span>Tecnologia de ponta para gestantes</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-display text-balance text-foreground mb-6 leading-tight">
              O Ensaio Gestante dos Seus <span className="text-primary italic"><TypingText text="Sonhos" /></span> sem Sair do Sofá! ✨🤰
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-muted-foreground text-balance max-w-2xl mx-auto mb-8 leading-relaxed">
              Transforme fotos simples do seu celular em um ensaio de estúdio luxuoso com o poder da nossa Inteligência Artificial. Rápido, fácil e profissional.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col items-center justify-center gap-4">
              <div className="relative group inline-block">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <WhatsAppButton text="Quero Meu Ensaio Agora" href="#pricing" className="relative w-full sm:w-auto shadow-xl" size="xl" />
              </div>
              <p className="text-sm text-muted-foreground flex items-center justify-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Sem agendamentos. Sem sair de casa.
              </p>
              
              <div className="mt-2 flex items-center gap-2 text-xs font-medium text-red-500 bg-red-50 px-3 py-1.5 rounded-full border border-red-100">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                {viewers} pessoas estão vendo esta página agora
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col items-center"
          >
            <BeforeAfterVisual />
            
            <div className="mt-6 w-full max-w-md bg-white p-4 rounded-2xl shadow-sm border border-primary/10 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-medium text-muted-foreground">
                <span className="flex items-center gap-1"><Sparkles className="w-3 h-3 text-primary"/> IA Processando...</span>
                <span className="text-primary font-bold">100%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-primary to-accent"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SOCIAL PROOF BAR */}
      <section className="py-12 bg-white border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 divide-y md:divide-y-0 md:divide-x divide-border/50">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="flex flex-col items-center justify-center text-center pt-4 md:pt-0"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-3 mx-auto">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <div className="text-4xl font-display font-bold text-foreground mb-1">
                +<AnimatedNumber end={2847} />
              </div>
              <p className="text-muted-foreground font-medium">Mamães Atendidas</p>
            </motion.div>
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: 0.1 }}
              className="flex flex-col items-center justify-center text-center pt-8 md:pt-0"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mb-3 mx-auto">
                <Star className="w-7 h-7 text-amber-500 fill-current" />
              </div>
              <div className="text-4xl font-display font-bold text-foreground mb-1">
                <AnimatedNumber end={4.9} duration={1} suffix="/5" />
              </div>
              <p className="text-muted-foreground font-medium">Avaliação Média</p>
            </motion.div>
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: 0.2 }}
              className="flex flex-col items-center justify-center text-center pt-8 md:pt-0"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center mb-3 mx-auto">
                <ImageIcon className="w-7 h-7 text-rose-400" />
              </div>
              <div className="text-4xl font-display font-bold text-foreground mb-1">
                +<AnimatedNumber end={28000} />
              </div>
              <p className="text-muted-foreground font-medium">Fotos Entregues</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Testimonial 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-card p-6 rounded-2xl shadow-sm border border-primary/5 hover:border-primary/20 transition-colors"
            >
              <div className="flex text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-foreground mb-4 italic">"Fiquei chocada com o resultado! Mandei uma foto de pijama e em algumas horas recebi um ensaio digno de capa de revista. Chorei de emoção."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold overflow-hidden">
                  <img src={`${import.meta.env.BASE_URL}images/social-proof-1.png`} alt="Cliente" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Amanda Silva</h4>
                  <p className="text-xs text-muted-foreground">São Paulo, SP</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="bg-card p-6 rounded-2xl shadow-sm border border-primary/5 hover:border-primary/20 transition-colors"
            >
              <div className="flex text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-foreground mb-4 italic">"Estava sem dinheiro para um estúdio. Essa foi a melhor decisão que tomei na gravidez! As fotos ficaram tão reais que minha família achou que eu tinha ido na praia!"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-primary/20 shrink-0">
                  <img src={`${import.meta.env.BASE_URL}images/social-proof-bruna.png`} alt="Bruna Costa" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Bruna Costa</h4>
                  <p className="text-xs text-muted-foreground">Rio de Janeiro, RJ</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="bg-card p-6 rounded-2xl shadow-sm border border-primary/5 hover:border-primary/20 transition-colors"
            >
              <div className="flex text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-foreground mb-4 italic">"Perfeito! A qualidade da imagem é absurda de boa. Imprimi em um quadro gigante para o quarto do bebê e não perdeu qualidade nenhuma."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-accent/20 shrink-0">
                  <img src={`${import.meta.env.BASE_URL}images/social-proof-camila.png`} alt="Camila Oliveira" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Camila Oliveira</h4>
                  <p className="text-xs text-muted-foreground">Curitiba, RJ</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STYLE GALLERY SECTION */}
      <section className="py-24 bg-primary/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp} className="inline-block bg-white px-6 py-3 rounded-2xl shadow-sm border border-primary/10 mb-8">
              <p className="text-foreground font-medium flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                A mesma tecnologia usada por estúdios profissionais, agora ao alcance de qualquer mamãe 🌟
              </p>
            </motion.div>

            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-display text-foreground mb-4">
              Escolha o Seu Cenário dos Sonhos
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Escolha o cenário que combina com a sua história. Não precisa de maquiagem pesada nem aluguel de roupas caras — nossa tecnologia cuida de tudo.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Style 1: Beach */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] shadow-lg hover:shadow-xl transition-all duration-500"
            >
              <img src={`${import.meta.env.BASE_URL}images/after-beach.png`} alt="Praia" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-display text-white mb-2 flex items-center gap-2">
                  <span>🌊</span> Praia
                </h3>
                <p className="text-white/90 text-sm">Cores quentes e o pôr do sol perfeito para iluminar sua barriga.</p>
              </div>
            </motion.div>

            {/* Style 2: Garden */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] shadow-lg hover:shadow-xl transition-all duration-500 border-2 border-primary/50"
            >
              <div className="absolute top-4 right-4 z-10 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" /> POPULAR
              </div>
              <img src={`${import.meta.env.BASE_URL}images/after-garden.png`} alt="Jardim" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-display text-white mb-2 flex items-center gap-2">
                  <span>🌸</span> Jardim
                </h3>
                <p className="text-white/90 text-sm">Delicadeza floral, tons pastéis e uma atmosfera de conto de fadas.</p>
              </div>
            </motion.div>

            {/* Style 3: Minimalist Studio */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] shadow-lg hover:shadow-xl transition-all duration-500"
            >
              <img src={`${import.meta.env.BASE_URL}images/after-studio.png`} alt="Estúdio Minimalista" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-display text-white mb-2 flex items-center gap-2">
                  <span>🤍</span> Estúdio Minimalista
                </h3>
                <p className="text-white/90 text-sm">Foco total em você e no bebê com fundos neutros e elegantes.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-4">Como Funciona?</h2>
            <p className="text-lg text-muted-foreground">3 Passos Simples para a sua mágica acontecer</p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Animated Connector Line for Desktop */}
            <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-1 bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.2 }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {/* Step 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300 border-2 border-primary relative z-10">
                  <span className="text-3xl font-display font-bold">1</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Escolha seu Plano</h3>
                <p className="text-muted-foreground">Selecione o pacote que melhor te atende logo abaixo na nossa tabela.</p>
              </motion.div>

              {/* Step 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300 border-2 border-primary relative z-10">
                  <svg className="w-10 h-10 fill-current text-[#25D366]" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.305-.885-.653-1.48-1.459-1.653-1.756-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Envie suas Fotos</h3>
                <p className="text-muted-foreground">Mande 3 fotos simples pelo WhatsApp (pode ser aquela selfie de pijama!).</p>
              </motion.div>

              {/* Step 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-primary shadow-lg shadow-primary/30 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300 relative z-10 border-2 border-primary">
                  <Star className="w-10 h-10 fill-current animate-pulse" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Receba a Magia</h3>
                <p className="text-muted-foreground">Em menos de 24 horas, seu ensaio profissional e emocionante está pronto.</p>
              </motion.div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <WhatsAppButton text="Começar Agora" href="#pricing" size="xl" />
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="py-24 bg-primary/5" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground font-semibold text-sm mb-4">
              <Zap className="w-4 h-4 fill-current text-accent" /> Preço por tempo limitado
            </div>
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-4">Escolha o Seu Pacote</h2>
            <p className="text-lg text-muted-foreground">Valores promocionais de lançamento.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
            
            {/* BRONZE */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              <h3 className="text-xl font-display font-semibold text-muted-foreground mb-2">BRONZE</h3>
              <p className="text-sm text-muted-foreground mb-6 min-h-[2.5rem]">Plano Teste — Veja a qualidade antes de tudo</p>
              <div className="mb-6 flex items-baseline">
                <span className="text-2xl font-semibold mr-1">R$</span>
                <span className="text-5xl font-display font-bold text-foreground">5,50</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                  <span><strong>1 Foto</strong> Profissional</span>
                </li>
                <li className="flex items-center text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                  <span>Alta Resolução (4K)</span>
                </li>
              </ul>
              <WhatsAppButton text="Quero o Plano Bronze" plan="bronze" variant="outline" className="w-full" size="lg" showIcon={true} />
            </motion.div>

            {/* GOLD (Anchored & Highlighted) — wrapper has no overflow-hidden so badge is visible */}
            <div className="relative pt-5 lg:-translate-y-4 z-10">
              {/* Badge is outside the overflow-hidden card */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 bg-primary text-white px-5 py-1.5 rounded-full text-sm font-bold tracking-wider flex items-center gap-1.5 shadow-lg whitespace-nowrap">
                <Star className="w-3.5 h-3.5 fill-current" /> MAIS VENDIDO
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative bg-gradient-to-b from-white to-primary/5 rounded-3xl p-8 border-2 border-primary shadow-2xl shadow-primary/20 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                
                <h3 className="text-2xl font-display font-bold text-primary mb-2 mt-2 text-center">OURO</h3>
                <p className="text-sm text-muted-foreground mb-4 text-center min-h-[2.5rem]">Ensaio completo para o seu álbum de memórias</p>
                
                <div className="text-center mb-1">
                  <span className="text-sm text-muted-foreground line-through">De: R$ 49,90</span>
                </div>
                <div className="mb-2 flex items-baseline justify-center text-primary">
                  <span className="text-2xl font-semibold mr-1">Por R$</span>
                  <span className="text-6xl font-display font-bold">20,00</span>
                </div>
                <p className="text-center text-sm font-medium text-accent mb-8 bg-accent/10 py-1.5 rounded-full w-max mx-auto px-4 border border-accent/20">
                  Apenas R$ 2,00 por foto!
                </p>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-center text-foreground font-medium">
                    <CheckCircle2 className="w-6 h-6 text-primary mr-3 shrink-0" />
                    <span><strong>10 Fotos</strong> Incríveis</span>
                  </li>
                  <li className="flex items-center text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                    <span>Cenários Variados</span>
                  </li>
                  <li className="flex items-center text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                    <span>Alta Resolução (4K)</span>
                  </li>
                  <li className="flex items-center text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                    <span>Prioridade na Fila de IA</span>
                  </li>
                </ul>
                <WhatsAppButton text="Quero o Plano Ouro" plan="ouro" className="w-full relative shadow-lg shadow-primary/30" size="xl" showIcon={true} />
                
                <div className="mt-6 flex items-center justify-center gap-2 text-sm text-foreground font-medium">
                  <svg className="w-5 h-5 text-[#32BCAD]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7.323 1.846L.518 8.651c-.69.69-.69 1.81 0 2.5l6.805 6.805c.69.69 1.81.69 2.5 0l6.805-6.805c.69-.69.69-1.81 0-2.5L9.823 1.846c-.69-.69-1.81-.69-2.5 0zM15.42 1.846l6.805 6.805c.69.69.69 1.81 0 2.5l-6.805 6.805c-.69.69-1.81.69-2.5 0l-1.39-1.39 5.416-5.415c.69-.69.69-1.81 0-2.5l-5.416-5.415 1.39-1.39c.69-.69 1.81-.69 2.5 0z"/>
                  </svg>
                  Pague seguro via Pix
                </div>
              </motion.div>
            </div>

            {/* SILVER */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              <h3 className="text-xl font-display font-semibold text-muted-foreground mb-2">PRATA</h3>
              <p className="text-sm text-muted-foreground mb-6 min-h-[2.5rem]">Plano Intermediário — 5 cenários para escolher</p>
              <div className="mb-6 flex items-baseline">
                <span className="text-2xl font-semibold mr-1">R$</span>
                <span className="text-5xl font-display font-bold text-foreground">14,50</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                  <span><strong>5 Fotos</strong> Profissionais</span>
                </li>
                <li className="flex items-center text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                  <span>Cenário Único</span>
                </li>
                <li className="flex items-center text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                  <span>Alta Resolução (4K)</span>
                </li>
              </ul>
              <WhatsAppButton text="Quero o Plano Prata" plan="prata" variant="outline" className="w-full" size="lg" showIcon={true} />
            </motion.div>

          </div>
          
          <div className="mt-12 text-center flex items-center justify-center gap-2 text-foreground/80 font-medium">
            <Check className="w-5 h-5 text-green-500" /> Satisfação garantida ou 100% do seu dinheiro de volta
          </div>
        </div>
      </section>

      {/* URGENCY SECTION */}
      <section className="py-16 bg-gradient-to-r from-primary via-primary to-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0%,transparent_100%)]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 text-white">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="bg-white/20 px-6 py-2 rounded-full backdrop-blur-sm border border-white/30 text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <AlertTriangle className="w-5 h-5" />
              Apenas 7 vagas disponíveis hoje!
            </div>
            
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Nossa IA tem capacidade limitada por dia
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl">
              Para garantir a máxima qualidade em cada ensaio gerado, limitamos a quantidade de mamães atendidas diariamente.
            </p>
            
            <WhatsAppButton 
              text="Garantir Minha Vaga Agora" 
              href="#pricing"
              size="xl" 
              className="bg-white text-primary hover:bg-white/90 border-none shadow-[0_0_40px_rgba(255,255,255,0.4)] animate-pulse" 
            />
          </motion.div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-4">Dúvidas Frequentes</h2>
            <p className="text-lg text-muted-foreground">Tudo o que você precisa saber antes de transformar suas fotos.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary/5 rounded-3xl p-6 sm:p-10 shadow-sm border border-primary/10"
          >
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left font-display text-lg">Vai ficar parecido comigo?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sim! Nossa IA é treinada especificamente para preservar 100% dos seus traços faciais originais. O resultado é uma versão cinematográfica e produzida de você mesma, mantendo sua essência!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left font-display text-lg">Como faço o pagamento?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Aceitamos Pix para garantir o processamento imediato do seu ensaio pela nossa IA. É um processo simples, rápido e totalmente seguro!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left font-display text-lg">Posso imprimir as fotos?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Com certeza! Nós entregamos todas as imagens em altíssima resolução (4K), o que as torna perfeitas para impressão em quadros grandes ou para montar álbuns físicos belíssimos. Suas memórias em máxima qualidade!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left font-display text-lg">Preciso de maquiagem profissional?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Não! Esse é o nosso maior diferencial. Basta enviar fotos simples do seu dia a dia (sim, pode ser de cara lavada e pijama!). Nossa tecnologia cuida de toda a transformação visual, adicionando maquiagem, iluminação e figurino.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left font-display text-lg">Em quanto tempo recebo as fotos?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Somos muito rápidos! Em menos de 24 horas após a confirmação do pagamento e o envio das suas fotos pelo WhatsApp, você receberá seu ensaio completo, pronto para postar e emocionar a todos.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left font-display text-lg">É seguro enviar minhas fotos?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Totalmente seguro. Suas fotos são protegidas com criptografia de ponta a ponta e, para garantir sua privacidade, elas são deletadas automaticamente dos nossos servidores após 7 dias da entrega do ensaio.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-7">
                <AccordionTrigger className="text-left font-display text-lg">E se eu não gostar do resultado?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Oferecemos garantia total de satisfação: se por qualquer motivo você não ficar encantada com o resultado, devolvemos 100% do seu dinheiro investido na mesma hora, sem perguntas ou burocracia!
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA & FOOTER */}
      <footer className="bg-foreground text-white pt-24 pb-12 relative overflow-hidden">
        {/* Soft glow in footer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Heart className="w-12 h-12 text-primary mx-auto mb-6 opacity-80" />
          <h2 className="text-4xl md:text-5xl font-display font-medium mb-6">
            Eternize este momento mágico.
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            A gravidez passa rápido, mas as memórias duram para sempre. Não deixe essa fase passar em branco por falta de tempo ou dinheiro para um estúdio tradicional.
          </p>
          
          <WhatsAppButton text="Transforme suas Memórias Hoje! 💕" size="xl" className="shadow-2xl shadow-primary/20 mb-16 hover:scale-105 transition-transform duration-300" />
          
          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-16 text-sm text-white/80">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
              <ShieldCheck className="w-4 h-4 text-green-400" /> Site Seguro
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Satisfação Garantida
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
              <Star className="w-4 h-4 text-amber-400 fill-current" /> +2.800 Clientes
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col items-center justify-center">
            <p className="text-white/50 text-sm font-sans mb-2">
              © 2026 Ensaio Gestante IA. Todos os direitos reservados.
            </p>
            <p className="text-white/30 text-xs">
              Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
