import type { Metadata } from "next";
import EjecucionHero from "@/components/ejecucion/EjecucionHero";
import EjecucionDolores from "@/components/ejecucion/EjecucionDolores";
import EjecucionQue from "@/components/ejecucion/EjecucionQue";
import EjecucionChecklist from "@/components/ejecucion/EjecucionChecklist";
import EjecucionProceso from "@/components/ejecucion/EjecucionProceso";
import EjecucionDiferencia from "@/components/ejecucion/EjecucionDiferencia";
import EjecucionFAQ from "@/components/ejecucion/EjecucionFAQ";
import EjecucionCTA from "@/components/ejecucion/EjecucionCTA";

export const metadata: Metadata = {
  title: "HECOM Ejecución | Construcción profesional sin imprevistos | Puebla",
  description:
    "¿Ya tienes tu proyecto ejecutivo y necesitas quien lo construya correctamente? HECOM Ejecución ofrece certeza de ejecución: presupuesto cerrado, programa real y visibilidad total.",
  openGraph: {
    title: "HECOM Ejecución | Construcción sin imprevistos",
    description:
      "¿Ya tienes tu proyecto ejecutivo? HECOM Ejecución: presupuesto cerrado, programa realista y visibilidad total durante la construcción.",
    type: "website",
  },
};

export default function EjecucionPage() {
  return (
    <>
      <EjecucionHero />
      <EjecucionDolores />
      <EjecucionQue />
      <EjecucionChecklist />
      <EjecucionProceso />
      <EjecucionDiferencia />
      <EjecucionFAQ />
      <EjecucionCTA />
    </>
  );
}
