import type { Metadata } from "next";
import LlaveHero from "@/components/llave-en-mano/LlaveHero";
import LlaveSituaciones from "@/components/llave-en-mano/LlaveSituaciones";
import LlaveQueIncluye from "@/components/llave-en-mano/LlaveQueIncluye";
import LlaveDiferencia from "@/components/llave-en-mano/LlaveDiferencia";
import LlaveChecklist from "@/components/llave-en-mano/LlaveChecklist";
import LlaveProceso from "@/components/llave-en-mano/LlaveProceso";
import LlaveFAQ from "@/components/llave-en-mano/LlaveFAQ";
import LlaveCTA from "@/components/llave-en-mano/LlaveCTA";

export const metadata: Metadata = {
  title: "HECOM Llave en Mano | Gestión integral de proyectos de construcción | Puebla",
  description:
    "¿Tienes una idea y no sabes por dónde empezar? HECOM Llave en Mano asume la responsabilidad integral de tu proyecto: diseño, ingeniería, permisos, construcción y entrega operativa bajo una sola dirección.",
  openGraph: {
    title: "HECOM Llave en Mano | De la idea a la apertura",
    description:
      "Diseño, ingeniería, permisos, construcción y entrega operativa — todo bajo una sola responsabilidad. Tú enfocas tu energía en tu negocio.",
    type: "website",
  },
};

export default function LlaveEnManoPage() {
  return (
    <>
      <LlaveHero />
      <LlaveSituaciones />
      <LlaveQueIncluye />
      <LlaveDiferencia />
      <LlaveChecklist />
      <LlaveProceso />
      <LlaveFAQ />
      <LlaveCTA />
    </>
  );
}
