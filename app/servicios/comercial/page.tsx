import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import ContactForm from "@/components/shared/ContactForm";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Construcción Comercial en Puebla | Walmart, OXXO, Liverpool",
  description:
    "Construcción comercial de alto desempeño en Puebla. Tiendas, restaurantes, oficinas y centros comerciales. Clientes: Walmart, OXXO, Elektra, Liverpool. Cotización gratuita.",
};

const projectTypes = [
  "Tiendas departamentales y de autoservicio",
  "Restaurantes y food halls",
  "Oficinas corporativas y coworking",
  "Centros comerciales y plazas",
  "Sucursales bancarias y financieras",
  "Locales de retail y franquicias",
  "Hoteles y espacios de hospitalidad",
  "Clínicas y consultorios médicos",
];

const commercialProjects = projects.filter((p) => p.category === "comercial");

const clients = ["WALMART", "OXXO", "ELEKTRA", "LIVERPOOL", "SANBORNS"];

export default function ComercialesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1567336273898-ebbf9eb4e054?w=1920&q=80"
            alt="Construcción comercial Puebla"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-36">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">
            Servicio especializado
          </span>
          <h1 className="font-avenir text-4xl md:text-6xl font-bold text-white mt-3 mb-4 max-w-3xl">
            Construcción Comercial de Alto Desempeño
          </h1>
          <div className="w-16 h-1 bg-accent mb-6" />
          <p className="text-white/80 text-lg max-w-2xl">
            Especializados en proyectos comerciales para las cadenas más
            importantes de México. Tiempos de entrega precisos y calidad que
            protege tu inversión.
          </p>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-avenir text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-6">
              Tu espacio comercial, listo para abrir
            </h2>
            <div className="w-12 h-1 bg-accent mb-8" />
            <div className="space-y-4 text-[#4A4A4A] leading-relaxed">
              <p>
                En HECOM entendemos que cada día que tu local no está operando
                es dinero que se pierde. Por eso nuestros proyectos comerciales
                están diseñados para cumplir con los plazos acordados, sin
                comprometer la calidad de los acabados ni la seguridad de las
                instalaciones.
              </p>
              <p>
                Hemos construido y remodelado espacios para algunas de las
                cadenas más exigentes de México: Walmart, OXXO, Elektra y
                Liverpool. Conocemos sus estándares corporativos, sus procesos
                de aprobación y lo que necesitan para abrir en tiempo.
              </p>
              <p>
                Nuestro servicio llave en mano cubre desde el diseño
                arquitectónico hasta la gestión de permisos, construcción de
                obra civil, instalaciones eléctricas, hidráulicas, HVAC y
                acabados. Un solo responsable, sin sorpresas.
              </p>
              <p>
                También trabajamos con empresas locales y emprendedores que
                están abriendo su primer local. Mismo rigor técnico, mismo
                compromiso de entrega.
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-avenir text-2xl font-bold text-[#1A1A2E] mb-6">
              Tipos de proyectos comerciales
            </h3>
            <ul className="space-y-3">
              {projectTypes.map((type) => (
                <li key={type} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-accent shrink-0" />
                  <span className="text-[#4A4A4A]">{type}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 bg-[#F8F7F4] p-6 rounded-sm">
              <p className="font-semibold text-[#1A1A2E] mb-2">
                ¿Tienes un proyecto comercial?
              </p>
              <p className="text-[#4A4A4A] text-sm mb-4">
                Primera consulta sin costo. Te atendemos en menos de 24 horas.
              </p>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-sm hover:bg-orange-600 transition-colors text-sm"
              >
                Solicitar cotización <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-20 px-4 md:px-8 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-avenir text-3xl font-bold text-[#1A1A2E] mb-12">
            Proyectos Comerciales Recientes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {commercialProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-sm overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow group"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-accent text-xs font-semibold uppercase tracking-widest">
                    {project.client}
                  </span>
                  <h3 className="font-avenir text-xl font-bold text-[#1A1A2E] mt-2 mb-3">
                    {project.title}
                  </h3>
                  <div className="flex gap-4 text-[#4A4A4A] text-xs mb-4">
                    <span>{project.area}</span>
                    <span>·</span>
                    <span>{project.duration}</span>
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

      {/* Clients */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#4A4A4A] text-sm font-semibold uppercase tracking-widest mb-10">
            Clientes que han confiado en nosotros
          </p>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            {clients.map((c) => (
              <span
                key={c}
                className="font-avenir text-2xl font-bold text-gray-200 hover:text-accent transition-colors cursor-default"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Form */}
      <section className="py-20 px-4 md:px-8 bg-[#F8F7F4]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-avenir text-3xl font-bold text-[#1A1A2E] mb-3">
              Solicita tu cotización comercial
            </h2>
            <p className="text-[#4A4A4A]">
              Completa el formulario y te contactamos en menos de 24 horas.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
