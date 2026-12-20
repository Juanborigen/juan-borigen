import { ElementSymbols } from "@/components/ElementSymbols";
import { CtaLink } from "@/components/CtaLink";
import { SESSIONS_PATH } from "@/lib/contact";

export const Yo = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-8 max-w-3xl mx-auto px-6 pt-40 pb-56">
      <p className="text-center text-2xl leading-relaxed text-foreground/80">
        Estoy aquí para poner al servicio todos mis hallazgos relacionados con la consciencia, metafísica, meditación, sabiduría ancestral y todas las diversas herramientas e ideas que tengan que ver con el desarrollo humano orientado a que cada vez podamos vivir mejores vidas, mas plenas, mas COHERENTES con nosotros mismos. Sin escaparnos del miedo, integrando cada parte de nuestro ser y cada area de nuestra vida.
      </p>
      <p className="text-2xl">Desde el Amor y hacia el poder personal.</p>
      <ElementSymbols />
      <CtaLink href={SESSIONS_PATH}>Trabaja conmigo</CtaLink>
    </section>
  );
};

export default Yo;
