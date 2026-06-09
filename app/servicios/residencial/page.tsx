import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import ContactForm from "@/components/shared/ContactForm";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Construcción Residencial en Puebla | Casas y Desarrollos",
  description:
    "Construcción de vivienda residencial en Puebla. Casas de lujo, desarrollos habitacionales y proyectos llave en mano. Más de 15 años de experiencia en Cholula, Puebla.",
};

const subServices = [
  {
    title: "Vivienda Residencial",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    description:
      "Casas diseñadas a medida con materiales de primera calidad, integración de sistemas domóticos y acabados premium que hacen de tu hogar un espacio único.",
    features: [
      "Diseño arquitectónico personalizado",
      "Materiales certificados y de origen verificado",
      "Domótica e iluminación inteligente",
      "Garantía de 12 meses en estructura",
    ],
  },
  {
    title: "Desarrollo de Vivienda",
    image: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=600&q=80",
    description:
      "Desarrollamos conjuntos habitacionales de 8 a 100+ viviendas con áreas comunes, seguridad perimetral y amenidades que aumentan el valor de tu inversión.",
    features: [
      "Proyectos de 8 a 100+ viviendas",
      "Áreas comunes y amenidades",
      "Seguridad perimetral integrada",
      "Administración del desarrollo",
    ],
  },
  {
    title: "Proyectos Llave en Mano",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80",
    description:
      "Desde el proyecto arquitectónico hasta la entrega con mobiliario. Un solo responsable para todo el proceso: diseño, permisos, construcción, instalaciones y acabados.",
    features: [
      "Diseño + construcción + acabados",
      "Gestión integral de permisos",
      "Coordinación de proveedores",
      "Entrega llave en mano",
    ],
  },
];

const residentialProjects = projects.filter((p) => p.category === "residencial");

export default function ResidencialPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
            alt="Vivienda residencial Puebla"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-36">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">
            Construcción residencial
          </span>
          <h1 className="font-avenir text-4xl md:text-6xl font-bold text-white mt-3 mb-4 max-w-3xl">
            Tu Casa Ideal, Construida con Precisión
          </h1>
          <div className="w-16 h-1 bg-accent mb-6" />
          <p className="text-white/80 text-lg max-w-2xl">
            Cada detalle importa cuando se trata de tu hogar. En HECOM
            construimos casas que reflejan tu estilo de vida y superan tus
            expectativas.
          </p>
        </div>
      </section>

      {/* Sub-services */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-avenir text-4xl font-bold text-[#1A1A2E] mb-4">
              Nuestros Servicios Residenciales
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </div>

          <div className="space-y-20">
            {subServices.map((service, i) => (
              <div
                key={service.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative h-80 rounded-sm overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="font-avenir text-3xl font-bold text-[#1A1A2E] mb-4">
                    {service.title}
                  </h3>
                  <div className="w-12 h-1 bg-accent mb-6" />
                  <p className="text-[#4A4A4A] leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-accent shrink-0" />
                        <span className="text-[#1A1A2E] text-sm font-medium">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 px-4 md:px-8 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-avenir text-3xl font-bold text-[#1A1A2E] mb-12">
            Proyectos Residenciales
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {residentialProjects.map((project) => (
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
                    <span>{project.location}</span>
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

      {/* Budget calc teaser */}
      <section className="py-16 px-4 md:px-8 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-avenir text-3xl font-bold text-white mb-4">
            ¿Cuánto cuesta construir tu casa?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            El costo varía según el nivel de acabados, la ubicación y el diseño.
            Una casa residencial en Puebla tiene un costo aproximado de{" "}
            <strong className="text-accent">$22,000 – $35,000 MXN/m²</strong>.
            Solicita una consulta gratuita para una estimación personalizada.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-8 py-4 rounded-sm hover:bg-orange-600 transition-colors"
          >
            Obtener estimación gratuita <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 px-4 md:px-8 bg-[#F8F7F4]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-avenir text-3xl font-bold text-[#1A1A2E] mb-3">
              Solicita información de tu proyecto residencial
            </h2>
            <p className="text-[#4A4A4A]">
              Sin compromiso. Te respondemos en menos de 24 horas.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
