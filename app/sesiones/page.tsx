import type { Metadata } from "next";
import { Sesiones } from "@/components/Sesiones";

export const metadata: Metadata = {
  title: "Sesiones | Juan Borigen",
};

export default function SesionesPage() {
  return (
    <main>
      <Sesiones />
    </main>
  );
}
