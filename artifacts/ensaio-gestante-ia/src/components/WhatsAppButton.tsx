import { MessageCircle } from "lucide-react";
import { makeWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/utils";
import { cn } from "@/lib/utils";

type Plan = keyof typeof WHATSAPP_MESSAGES;

interface WhatsAppButtonProps {
  text?: string;
  className?: string;
  size?: "sm" | "default" | "lg" | "xl";
  variant?: "default" | "outline" | "secondary";
  plan?: Plan;
  showIcon?: boolean;
  /** Override the destination URL entirely (e.g. "#pricing" for scroll anchors) */
  href?: string;
}

const sizeClasses = {
  sm: "h-9 px-4 text-sm rounded-lg",
  default: "h-10 px-5 text-sm rounded-xl",
  lg: "h-12 px-8 text-base rounded-xl",
  xl: "h-14 px-10 text-lg font-semibold rounded-2xl",
};

const variantClasses = {
  default:
    "bg-gradient-to-r from-primary to-[#e29eaa] text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40",
  outline:
    "border-2 border-primary bg-white text-primary hover:bg-primary hover:text-white",
  secondary:
    "bg-foreground/8 border-2 border-foreground/20 text-foreground hover:border-primary hover:text-primary hover:bg-primary/5",
};

export function WhatsAppButton({
  text = "Falar pelo WhatsApp",
  className,
  size = "xl",
  variant = "default",
  plan = "default",
  showIcon = false,
  href,
}: WhatsAppButtonProps) {
  const isExternal = !href;
  const url = href ?? makeWhatsAppUrl(plan);

  return (
    <a
      href={url}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 cursor-pointer select-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {showIcon && <MessageCircle className="w-5 h-5 shrink-0" />}
      {text}
    </a>
  );
}
