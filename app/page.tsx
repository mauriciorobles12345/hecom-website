import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ClientLogos from "@/components/home/ClientLogos";
import Stats from "@/components/home/Stats";
import Services from "@/components/home/Services";
import WhyHECOM from "@/components/home/WhyHECOM";
import FeaturedPortfolio from "@/components/home/FeaturedPortfolio";
import EjecucionTeaser from "@/components/home/EjecucionTeaser";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import QuickContact from "@/components/home/QuickContact";

export const metadata: Metadata = {
  title: "Constructora en Puebla | Sin imprevistos, en tiempo y presupuesto | HECOM",
  description:
    "¿Tuviste una mala experiencia con una constructora? HECOM entrega proyectos comerciales, residenciales e industriales en tiempo, costo y calidad. Presupuesto cerrado. Puebla y todo México.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Stats />
      <Services />
      <WhyHECOM />
      <FeaturedPortfolio />
      <EjecucionTeaser />
      <Process />
      <Testimonials />
      <QuickContact />
    </>
  );
}
