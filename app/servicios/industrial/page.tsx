import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, TrendingUp } from "lucide-react";
import ContactForm from "@/components/shared/ContactForm";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Naves Industriales en Puebla | Construcción Industrial HECOM",
  description:
    "Construcción de naves industriales, parques logísticos y plantas de manufactura en Puebla. Aprovecha el boom del nearshoring. Clase A, LEED. Cotización gratuita.",
};

const projectTypes = [
  "Naves industriales clase A",
  "Parques logísticos y bodegas",
  "Plantas de manufactura ligera y pesada",
  "Centros de distribución y e-commerce",
  "Data centers e infraestructura tecnológica",
  "Talleres y mantenimiento industrial",
];

const specs = [
  { label: "Claro libre", value: "Hasta 16 metros" },
  { label: "Capacidad de piso", value: "Hasta 7 ton/m²" },
  { label: "Potencia eléctrica", value: "Media y alta tensión" },
  { label: "Normativa", value: "NFPA, NOM, IMSS" },
  { label: "Certificaciones", value: "LEED, BOMA" },
  { label: "Tiempo de entrega", value: "6 – 18 meses" },
];

const industrialProjects = projects.filter((p) => p.category === "industrial");

export default function IndustrialPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
            alt="Naves industriales Puebla"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-36">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">
            Construcción industrial
          </span>
          <h1 className="font-avenir text-4xl md:text-6xl font-bold text-white mt-3 mb-4 max-w-3xl">
            Naves y Espacios Industriales para el México del Futuro
          </h1>
          <div className="w-16 h-1 bg-accent mb-6" />
          <p className="text-white/80 text-lg max-w-2xl">
            Aprovecha el boom del nearshoring en Puebla. Construimos instalaciones
            industriales clase A que cumplen con los más altos estándares
            nacionales e internacionales.
          </p>
        </div>
      </section>

      {/* Nearshoring context */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp size={20} className="text-accent" />
              <span className="text-accent text-sm font-semibold uppercase tracking-widest">
                Oportunidad de mercado
              </span>
            </div>
            <h2 className="font-avenir text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-6">
              Puebla: epicentro del nearshoring en México
            </h2>
            <div className="w-12 h-1 bg-accent mb-8" />
            <div className="space-y-4 text-[#4A4A4A] leading-relaxed">
              <p>
                La relocalización de cadenas productivas hacia México está
                generando una demanda sin precedentes de espacio industrial de
                calidad. Puebla —con su tradición automotriz, su infraestructura
                y su capital humano— está en el centro de esta transformación.
              </p>
              <p>
                El Corredor Industrial Cuautlancingo-Huejotzingo concentra a
                Volkswagen y decenas de empresas Tier 1 y Tier 2. Los parques
                FINSA, Vesta y Prologis reportan tasas de vacancia históricamente
                bajas. La demanda supera a la oferta.
              </p>
              <p>
                En HECOM hemos construido naves industriales que cumplen con los
                estándares que exigen las empresas internacionales: claro libre
                de 10-16m, pisos de alta resistencia, instalaciones certificadas
                y tiempos de entrega comprometidos.
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-avenir text-2xl font-bold text-[#1A1A2E] mb-6">
              Tipos de proyectos industriales
            </h3>
            <ul className="space-y-3 mb-8">
              {projectTypes.map((type) => (
                <li key={type} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-accent shrink-0" />
                  <span className="text-[#4A4A4A]">{type}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-sm hover:bg-orange-600 transition-colors text-sm"
            >
              Consulta técnica gratuita <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Tech specs */}
      <section className="py-20 px-4 md:px-8 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-avenir text-3xl font-bold text-white mb-4">
              Especificaciones técnicas
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Construimos con los parámetros técnicos que exigen los estándares
              industriales nacionales e internacionales.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="bg-white/5 border border-white/10 rounded-sm p-6 text-center"
              >
                <p className="text-accent font-bold text-xl mb-2">{spec.value}</p>
                <p className="text-white/60 text-sm">{spec.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 px-4 md:px-8 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-avenir text-3xl font-bold text-[#1A1A2E] mb-12">
            Proyectos Industriales
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {industrialProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-sm overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow group"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-avenir text-xl font-bold text-[#1A1A2E] mb-2">
                    {project.title}
                  </h3>
                  <div className="flex gap-4 text-[#4A4A4A] text-xs mb-3">
                    <span>{project.area}</span>
                    <span>·</span>
                    <span>{project.duration}</span>
                  </div>
                  <p className="text-[#4A4A4A] text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-avenir text-3xl font-bold text-[#1A1A2E] mb-3">
              Consulta técnica para proyectos industriales
            </h2>
            <p className="text-[#4A4A4A]">
              Nuestro equipo de ingenieros te atenderá en menos de 24 horas.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
