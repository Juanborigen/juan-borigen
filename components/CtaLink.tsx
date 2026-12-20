import type { ReactNode } from "react";
import { TransitionLink } from "@/components/TransitionLink";

// `!` en el color: la regla global de `a` pisa las utilidades de texto.
// Borde sutil para que el blanco no se pierda sobre el fondo claro.
const CTA_BASE_CLASSES =
  "inline-flex items-center justify-center px-8 py-3 text-xl tracking-wide rounded-full border border-main-black/15 bg-main-white text-main-black! transition-colors duration-300";

type CtaTone = "water" | "fire" | "air";

// Hover por elemento. Air es claro: texto negro para mantener contraste.
const CTA_TONE_CLASSES: Record<CtaTone, string> = {
  water: "hover:border-water hover:bg-water hover:text-main-white!",
  fire: "hover:border-fire hover:bg-fire hover:text-main-white!",
  air: "hover:border-air hover:bg-air hover:text-main-black!",
};

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  // Color del hover
  tone?: CtaTone;
  // Externo: abre en pestaña nueva, sin transición de página
  external?: boolean;
  className?: string;
};

export const CtaLink = ({
  href,
  children,
  tone = "water",
  external = false,
  className = "",
}: CtaLinkProps) => {
  const classes = `${CTA_BASE_CLASSES} ${CTA_TONE_CLASSES[tone]} ${className}`;

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
    </a>
  ) : (
    <TransitionLink href={href} className={classes}>
      {children}
    </TransitionLink>
  );
};

export default CtaLink;
