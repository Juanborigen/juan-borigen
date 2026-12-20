import { CtaLink } from "@/components/CtaLink";
import { WHATSAPP_SESSIONS_URL } from "@/lib/contact";

type SessionPillar = {
  title: string;
  description: string;
  dotClass: string;
};

// Cada pilar lleva el color de un elemento como viñeta
const PILLARS: SessionPillar[] = [
  {
    title: "Te escucho.",
    description:
      "Abrimos un espacio sin juicio para que puedas expresarte con libertad y sin máscaras.",
    dotClass: "bg-water",
  },
  {
    title: "Te devuelvo lo que veo.",
    description:
      "Te comparto mi lectura con claridad, practicidad y respeto, pero sin anestesia ni sentimientos de lástima. Atacamos los patrones, los nudos y lo que te está frenando.",
    dotClass: "bg-fire",
  },
  {
    title: "Te doy herramientas.",
    description:
      "Prácticas concretas para que sigas caminando por tu cuenta, más allá de nuestras sesiones.",
    dotClass: "bg-earth",
  },
];

export const Sesiones = () => (
  <section className="flex flex-col gap-10 max-w-2xl mx-auto px-6 pt-32 pb-56">
    <header className="flex flex-col gap-4 text-center">
      <h1 className="text-5xl md:text-6xl font-light tracking-tight">Trabaja conmigo</h1>
      {/* opacity en vez de text-foreground/60: la regla global de `p` pisa el color */}
      <p className="text-xl md:text-2xl italic opacity-60">
        El guerrero no lucha contra el mundo. Lucha consigo mismo.
      </p>
    </header>

    <p className="text-2xl leading-relaxed">
      Un espacio para detenerte, mirarte con honestidad y entender qué se está estancando en tu vida
      y por qué.
    </p>

    <ul className="flex flex-col gap-6">
      {PILLARS.map(({ title, description, dotClass }) => (
        <li key={title} className="flex gap-4">
          <span aria-hidden className={`shrink-0 w-2.5 h-2.5 mt-3 rounded-full ${dotClass}`} />
          <p className="text-xl leading-relaxed">
            <strong className="font-semibold">{title}</strong> {description}
          </p>
        </li>
      ))}
    </ul>

    <p className="text-2xl leading-relaxed">
      No hace falta esperar años para que algo se mueva. Cada sesión está pensada para ser efectiva
      y transformadora, con la energía única del aquí y ahora.
    </p>

    <CtaLink href={WHATSAPP_SESSIONS_URL} external className="self-center mt-4">
      Quiero comenzar
    </CtaLink>
  </section>
);

export default Sesiones;
