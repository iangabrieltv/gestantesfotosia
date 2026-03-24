import { motion } from "framer-motion";
import { Star, CheckCircle2, Heart, Sparkles, Image as ImageIcon, Clock } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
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

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary/20">
      
      <FloatingWhatsApp />

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        {/* Background Decorative Image */}
        <div className="absolute inset-0 -z-10 opacity-30">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Fundo abstrato luxuoso"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>

        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              <Sparkles className="w-4 h-4" />
              <span>Tecnologia de ponta para gestantes</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-7xl font-display text-balance text-foreground mb-6 leading-tight">
              O Ensaio Gestante dos Seus Sonhos <span className="text-primary italic">sem Sair do Sofá!</span> ✨🤰
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-muted-foreground text-balance max-w-2xl mx-auto mb-10 leading-relaxed">
              Transforme fotos simples do seu celular em um ensaio de estúdio luxuoso com o poder da nossa Inteligência Artificial. Rápido, fácil e profissional.
            </motion.p>
            
            <motion.div variants={fadeInUp}>
              <WhatsAppButton className="w-full sm:w-auto shadow-primary/30 hover:shadow-primary/50" />
              <p className="mt-4 text-sm text-muted-foreground flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Sem agendamentos. Sem sair de casa.
              </p>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <BeforeAfterVisual />
          </motion.div>
        </div>
      </section>

      {/* STYLE GALLERY SECTION */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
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
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-200 via-amber-100 to-rose-200 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/50 to-transparent">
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
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-rose-50 to-emerald-100 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/50 to-transparent">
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
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-stone-100 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/40 to-transparent">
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
      <section className="py-24 bg-primary/5 relative">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-4">Como Funciona?</h2>
            <p className="text-lg text-muted-foreground">3 Passos Simples para a sua mágica acontecer</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Step 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300 border border-primary/10">
                <span className="text-3xl font-display font-bold">1</span>
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">Escolha seu Plano</h3>
              <p className="text-muted-foreground">Selecione o pacote que melhor te atende logo abaixo.</p>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center text-center group relative"
            >
              {/* Connector lines for desktop */}
              <div className="hidden md:block absolute top-10 left-[-50%] right-[50%] h-[2px] bg-gradient-to-r from-transparent via-primary/20 to-transparent -z-10" />
              
              <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300 border border-primary/10">
                <ImageIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">Envie suas Fotos</h3>
              <p className="text-muted-foreground">Mande 3 fotos simples pelo WhatsApp (mesmo aquelas de pijama!).</p>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center text-center group relative"
            >
              {/* Connector lines for desktop */}
              <div className="hidden md:block absolute top-10 left-[-50%] right-[50%] h-[2px] bg-gradient-to-r from-transparent via-primary/20 to-transparent -z-10" />

              <div className="w-20 h-20 rounded-2xl bg-primary shadow-lg shadow-primary/30 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">Receba a Magia</h3>
              <p className="text-muted-foreground">Em menos de 24 horas, seu ensaio profissional está pronto no seu celular.</p>
            </motion.div>
          </div>

          <div className="mt-16 text-center">
            <WhatsAppButton text="Começar Agora! 🎉" size="xl" />
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="py-24 bg-white" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-4">Escolha o Seu Pacote</h2>
            <p className="text-lg text-muted-foreground">Valores promocionais de lançamento.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
            
            {/* BRONZE */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-display font-semibold text-muted-foreground mb-2">BRONZE</h3>
              <p className="text-sm text-muted-foreground mb-6 h-10">Plano Isca - Para você testar nossa qualidade</p>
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
              <WhatsAppButton text="Quero Este Plano" variant="outline" className="w-full" size="lg" />
            </motion.div>

            {/* GOLD (Anchored & Highlighted) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative bg-gradient-to-b from-white to-primary/5 rounded-3xl p-8 border-2 border-primary shadow-2xl shadow-primary/20 transform lg:-translate-y-4 z-10"
            >
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold tracking-wider flex items-center gap-1 shadow-md">
                <Star className="w-4 h-4 fill-current" /> MAIS VENDIDO
              </div>
              
              <h3 className="text-2xl font-display font-bold text-primary mb-2 mt-4 text-center">OURO</h3>
              <p className="text-sm text-muted-foreground mb-6 text-center h-10">Ensaio completo para o seu álbum de memórias</p>
              
              <div className="mb-2 flex items-baseline justify-center text-primary">
                <span className="text-2xl font-semibold mr-1">R$</span>
                <span className="text-6xl font-display font-bold">20,00</span>
              </div>
              <p className="text-center text-sm font-medium text-accent mb-8 bg-accent/10 py-1 rounded-full w-max mx-auto px-4">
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
                  <span>Prioridade na Fila</span>
                </li>
              </ul>
              <WhatsAppButton text="Quero o Plano Ouro ✨" className="w-full" size="xl" />
            </motion.div>

            {/* SILVER */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-display font-semibold text-muted-foreground mb-2">PRATA</h3>
              <p className="text-sm text-muted-foreground mb-6 h-10">Plano Intermediário</p>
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
              <WhatsAppButton text="Quero Este Plano" variant="outline" className="w-full" size="lg" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-primary/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-4">Dúvidas Frequentes</h2>
            <p className="text-lg text-muted-foreground">Tudo o que você precisa saber antes de transformar suas fotos.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-primary/10"
          >
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Vai ficar parecido comigo?</AccordionTrigger>
                <AccordionContent>
                  Sim! Nossa IA é treinada especificamente para preservar 100% dos seus traços faciais originais. O resultado é uma versão cinematográfica e produzida de você mesma, mantendo sua essência!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Como faço o pagamento?</AccordionTrigger>
                <AccordionContent>
                  Aceitamos Pix para garantir o processamento imediato do seu ensaio pela nossa IA. É um processo simples, rápido e totalmente seguro!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Posso imprimir as fotos?</AccordionTrigger>
                <AccordionContent>
                  Com certeza! Nós entregamos todas as imagens em altíssima resolução (4K), o que as torna perfeitas para impressão em quadros grandes ou para montar álbuns físicos belíssimos. Suas memórias em máxima qualidade!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>Preciso de maquiagem profissional?</AccordionTrigger>
                <AccordionContent>
                  Não! Esse é o nosso maior diferencial. Basta enviar fotos simples do seu dia a dia (sim, pode ser de cara lavada e pijama!). Nossa tecnologia cuida de toda a transformação visual, adicionando maquiagem, iluminação e figurino.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger>Em quanto tempo recebo as fotos?</AccordionTrigger>
                <AccordionContent>
                  Somos muito rápidos! Em menos de 24 horas após a confirmação do pagamento e o envio das suas fotos pelo WhatsApp, você receberá seu ensaio completo, pronto para postar e emocionar a todos.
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
          
          <WhatsAppButton text="Transforme suas Memórias Hoje! 💕" size="xl" className="shadow-2xl shadow-primary/20 mb-20" />
          
          <div className="border-t border-white/10 pt-8 mt-12 flex flex-col items-center justify-center">
            <p className="text-white/50 text-sm font-sans">
              © 2026 Ensaio Gestante IA. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
