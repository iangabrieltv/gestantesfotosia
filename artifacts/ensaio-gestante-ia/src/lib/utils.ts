import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const PHONE = "5582999509049";

export const WHATSAPP_MESSAGES = {
  default: "Olá Amor e Memórias! Gostaria de saber mais sobre o Ensaio Gestante IA.",
  bronze: "Olá Amor e Memórias! Vi a página e quero garantir meu Ensaio Bronze por R$ 5,50. Quero fazer o teste e ver como minha foto de casa fica profissional! ✨",
  prata: "Olá Amor e Memórias! Quero o Combo Prata de 5 fotos por R$ 14,50. Gostei da ideia de variar os cenários e quero fotos lindas da minha barriguinha hoje! 💖",
  ouro: "Olá Amor e Memórias! Quero o Ensaio Ouro Completo com 10 fotos por R$ 20,00. Esse é o melhor custo-benefício e quero o álbum completo para a minha gestação! 🌟",
};

export function makeWhatsAppUrl(plan: keyof typeof WHATSAPP_MESSAGES = "default") {
  const msg = encodeURIComponent(WHATSAPP_MESSAGES[plan]);
  return `https://wa.me/${PHONE}?text=${msg}`;
}

export const WHATSAPP_URL = makeWhatsAppUrl("default");
