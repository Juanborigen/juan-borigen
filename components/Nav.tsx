"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { TransitionLink } from "@/components/TransitionLink";
import { useThemeStore } from "@/lib/store/useThemeStore";
import { SESSIONS_PATH } from "@/lib/contact";

const NAV_ITEMS = [
  { label: "Escritos", href: "/escritos" },
  { label: "Yo", href: "/yo" },
  { label: "Canales", href: "/canales" },
  { label: "Sesiones", href: SESSIONS_PATH },
] as const;

const MOBILE_MENU_ID = "mobile-menu";

const ThemeToggle = () => {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  useEffect(() => {
    useThemeStore.getState().syncFromDocument();
  }, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Activar modo oscuro" : "Activar modo claro"}
      className="text-foreground/40 hover:text-foreground transition-colors duration-300 pointer-events-auto"
    >
      {theme === "light" ? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      )}
    </button>
  );
};

type MenuButtonProps = {
  isOpen: boolean;
  onClick: () => void;
};

// Dos líneas que se cruzan en X al abrir
const MenuButton = ({ isOpen, onClick }: MenuButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-expanded={isOpen}
    aria-controls={MOBILE_MENU_ID}
    aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
    className="relative w-6 h-5 md:hidden"
  >
    <span
      className={`absolute left-0 w-full h-px bg-foreground transition-transform duration-300 ease-out ${
        isOpen ? "top-1/2 rotate-45" : "top-1.5"
      }`}
    />
    <span
      className={`absolute left-0 w-full h-px bg-foreground transition-transform duration-300 ease-out ${
        isOpen ? "top-1/2 -rotate-45" : "bottom-1.5"
      }`}
    />
  </button>
);

export const Nav = () => {
  const pathname = usePathname();
  const lenis = useLenis();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Cierra al navegar: el overlay de transición tapa el cierre
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Bloquea el scroll de fondo y habilita Escape mientras está abierto
  useEffect(() => {
    if (!isMenuOpen) return;

    lenis?.stop();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen, lenis]);

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 px-6 flex items-center justify-between pointer-events-none max-w-6xl mx-auto">

      {/* Panel mobile: debajo del logo y la pastilla */}
      <div
        id={MOBILE_MENU_ID}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`fixed inset-0 flex items-center justify-center bg-background transition-[opacity,visibility] duration-300 md:hidden ${
          isMenuOpen ? "visible opacity-100 pointer-events-auto" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-8">
          {NAV_ITEMS.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <TransitionLink
                  href={href}
                  className={`text-4xl transition-colors duration-300 ${
                    isActive ? "text-foreground underline-offset-8 underline" : "text-foreground/40 hover:text-foreground"
                  }`}
                >
                  {label}
                </TransitionLink>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Logo — izquierda */}
      <TransitionLink
        href="/"
        className="relative text-3xl font-thin tracking-tight leading-none text-foreground/40 hover:text-foreground transition-colors duration-300 select-none pointer-events-auto"
      >
        Juan Borigen
      </TransitionLink>

      {/* Pastilla — derecha: links en desktop, hamburguesa en mobile */}
      <div className="relative flex items-center gap-6 px-6 py-3 bg-background/80 backdrop-blur-xl rounded-2xl pointer-events-auto">
        <ul className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <TransitionLink
                  href={href}
                  className={`text-xl transition-colors duration-300 ${
                    isActive ? "text-foreground underline-offset-4 underline" : "text-foreground/40 hover:text-foreground"
                  }`}
                >
                  {label}
                </TransitionLink>
              </li>
            );
          })}
        </ul>
        <ThemeToggle />
        <MenuButton isOpen={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)} />
      </div>

    </nav>
  );
};

export default Nav;
