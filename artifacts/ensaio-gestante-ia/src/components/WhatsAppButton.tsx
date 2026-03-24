import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/utils";

interface WhatsAppButtonProps {
  text?: string;
  className?: string;
  size?: "default" | "sm" | "lg" | "xl";
  variant?: "default" | "whatsapp";
}

export function WhatsAppButton({ 
  text = "Quero Meu Ensaio Agora! 💬", 
  className,
  size = "xl",
  variant = "default"
}: WhatsAppButtonProps) {
  return (
    <a 
      href={WHATSAPP_URL} 
      target="_blank" 
      rel="noopener noreferrer"
      className="inline-block"
    >
      <Button size={size} variant={variant} className={className}>
        {variant === "whatsapp" && <MessageCircle className="mr-2 h-5 w-5" />}
        {text}
      </Button>
    </a>
  );
}
