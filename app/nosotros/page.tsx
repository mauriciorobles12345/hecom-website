import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Heart, Lightbulb, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Nosotros | Constructora Familiar en Cholula, Puebla",
  description:
    "HECOM: constructora familiar con más de 15 años en Puebla. Conoce nuestra historia, valores y equipo. Basados en Cholula, construimos en todo México.",
};

const timeline = [
  {
    year: "2009",
    event: "Fundación de HECOM",
    detail:
      "Nacimos en Cholula, Puebla, con el objetivo de ofrecer servicios de construcción con calidad y honestidad.",
  },
  {
    year: "2012",
    event: "Primer contrato con cadena nacional",
    detail:
      "Construimos nuestra primera tienda OXXO. Inicio de nuestra especialización en construcción comercial.",
  },
  {
    year: "2015",
    event: "Expansión a sector residencial",
    detail:
      "Lanzamos nuestra división de vivienda residencial y completamos nuestro primer desarrollo habitacional.",
  },
  {
    year: "2018",
    event: "Proyectos industriales",
    detail:
      "Incursionamos en el sector industrial con nuestra primera nave en Cuautlancingo.",
  },
  {
    year: "2021",
    event: "Expansión nacional",
    detail:
      "Presencia en 5 estados: Puebla, Tlaxcala, Hidalgo, Estado de México y Veracruz.",
  },
  {
    year: "2024",
    event: "200+ proyectos completados",
    detail:
      "Más de 50,000 m² construidos y relaciones de largo plazo con los mejores clientes de México.",
  },
];

const values = [
  {
    icon: Award,
    title: "Calidad",
    description:
      "Utilizamos materiales certificados y procesos constructivos que garantizan la durabilidad de cada proyecto.",
  },
  {
    icon: Heart,
    title: "Compromiso",
    description:
      "Cumplimos lo que prometemos: tiempos, presupuestos y especificaciones. Tu proyecto es nuestra responsabilidad.",
  },
  {
    icon: Lightbulb,
    title: "Innovación",
    description:
      "Adoptamos nuevas tecnologías y materiales que mejoran la eficiencia y sustentabilidad de nuestras obras.",
  },
  {
    icon: Shield,
    title: "Integridad",
    description:
      "Transparencia total en costos, avances y decisiones. Construimos relaciones de confianza que duran décadas.",
  },
];

const team = [
  {
    name: "Carlos A. Robles",
    role: "CEO",
    bio: "Licenciado, maestro y doctor en Administración de Empresas. Fundador y CEO de HECOM, responsable de la visión estratégica, la cultura y el crecimiento sostenido de la empresa.",
    image: "/carlos.png",
    initials: "CR",
  },
];

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
            alt="Equipo HECOM"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-36">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">
            Nuestra historia
          </span>
          <h1 className="font-avenir text-4xl md:text-6xl font-bold text-white mt-3 mb-4">
            Una empresa familiar con alma de constructor
          </h1>
          <div className="w-16 h-1 bg-accent" />
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-5 text-[#4A4A4A] leading-relaxed">
            <p>
              HECOM nació en 2009 en Cholula, Puebla, de la mano de una familia
              con décadas de experiencia en construcción y un sueño claro:
              crear una empresa que combinara la calidez del trato familiar con
              la exigencia técnica de los mejores proyectos del país.
            </p>
            <p>
              Empezamos construyendo casas para vecinos y amigos en San Andrés
              Cholula. Cada proyecto era una oportunidad para aprender, mejorar
              y demostrar que se puede construir con honestidad y calidad. La
              reputación se fue construyendo obra por obra, como se hace en la
              industria de la construcción: con resultados.
            </p>
            <p>
              Hoy, 15 años después, hemos construido más de 200 proyectos y más
              de 50,000 m² en todo México. Trabajamos con Walmart, OXXO, Elektra
              y Liverpool. Construimos naves industriales clase A en el Corredor
              Puebla-Tlaxcala. Desarrollamos vivienda residencial de lujo en las
              mejores colonias de Puebla.
            </p>
            <p>
              Pero lo que más nos enorgullece no son los metros cuadrados ni los
              contratos grandes. Es la lista de clientes que han regresado a
              contratarnos por segunda, tercera y cuarta vez. Eso es lo que nos
              dice que estamos haciendo las cosas bien.
            </p>
          </div>

          <div className="relative h-96 lg:h-auto rounded-sm overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
              alt="Construcción HECOM"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 md:px-8 bg-[#F8F7F4]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-avenir text-4xl font-bold text-primary mb-4">
              Nuestra trayectoria
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </div>

          <div className="relative">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-gray-200 hidden md:block" />
            <div className="space-y-8">
              {timeline.map((item) => (
                <div key={item.year} className="flex gap-8 items-start">
                  <div className="w-32 shrink-0 text-right">
                    <span className="font-avenir text-2xl font-bold text-accent">
                      {item.year}
                    </span>
                  </div>
                  <div className="hidden md:flex w-8 shrink-0 flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-accent border-4 border-white shadow-sm mt-1.5" />
                  </div>
                  <div className="pb-8">
                    <h3 className="font-semibold text-primary text-lg mb-2">
                      {item.event}
                    </h3>
                    <p className="text-[#4A4A4A] text-sm leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-avenir text-4xl font-bold text-primary mb-4">
              Nuestros Valores
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center p-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon size={28} className="text-accent" />
                </div>
                <h3 className="font-avenir text-xl font-bold text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 md:px-8 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-avenir text-4xl font-bold text-primary mb-4">
              Dirección General
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </div>
          <div className="flex justify-center">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-sm overflow-hidden border border-gray-100 text-center max-w-sm w-full">
                <div className="relative h-56">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-avenir text-xl font-bold text-primary">
                    {member.name}
                  </h3>
                  <p className="text-accent text-sm font-semibold mt-1 mb-4">
                    {member.role}
                  </p>
                  <p className="text-[#4A4A4A] text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 md:px-8 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-avenir text-3xl font-bold text-white mb-4">
            ¿Listo para construir con nosotros?
          </h2>
          <p className="text-white/70 mb-8">
            La primera consulta es gratuita. Cuéntanos tu proyecto y juntos
            encontramos la mejor solución.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-8 py-4 rounded-sm hover:bg-orange-600 transition-colors"
          >
            Iniciar conversación <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
