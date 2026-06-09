"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Compass, Ruler, Calculator, Stamp, CalendarRange, Building2, LineChart, KeyRound } from "lucide-react";

const etapas = [
  { icon: Compass, n: "01", title: "Definición estratégica", desc: "Antes de diseñar una sola línea, entendemos qué quieres lograr con el proyecto — negocio, patrimonio, operación. Las decisiones de diseño siguen a los objetivos, no al revés." },
  { icon: Ruler, n: "02", title: "Diseño e ingeniería", desc: "Coordinamos arquitectos e ingenieros bajo una misma dirección. Sin versiones contradictorias. Sin decisiones aisladas que generen problemas después." },
  { icon: Calculator, n: "03", title: "Presupuesto estructurado", desc: "Sabes cuánto costará tu proyecto antes de comprometerte. Presupuestos desarrollados sobre información real — no estimaciones optimistas para ganar el contrato." },
  { icon: Stamp, n: "04", title: "Permisos y trámites", desc: "Gestionamos los permisos, licencias y trámites necesarios. Tú no tienes que conocer la burocracia municipal ni estatal para que tu proyecto avance." },
  { icon: CalendarRange, n: "05", title: "Planeación de ejecución", desc: "Antes de iniciar la obra, planeamos cada etapa con realismo. Los programas que presentamos son los que cumplimos — no los que se ven bien en papel." },
  { icon: Building2, n: "06", title: "Construcción coordinada", desc: "Coordinamos a todos los especialistas de obra bajo una sola dirección. Tú tienes un solo punto de contacto. Nosotros resolvemos la complejidad." },
  { icon: LineChart, n: "07", title: "Seguimiento y control", desc: "Reportes periódicos de avance. Control de calidad continuo. Gestión de imprevistos sin que tengas que intervenir en cada decisión operativa." },
  { icon: KeyRound, n: "08", title: "Entrega operativa", desc: "El proyecto no termina cuando acaba la construcción. Termina cuando está listo para operar. Esa es nuestra definición de entrega." },
];

export default function LlaveQueIncluye() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>Qué incluye</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            Lo que significa que HECOM asuma la responsabilidad integral de tu proyecto
          </h2>
          <p className="text-lg mt-4" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-avenir)" }}>
            No tercerizamos la gestión. La lideramos.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {etapas.map((e, i) => (
            <motion.div key={e.n}
              initial={{ opacity: 0, y: 25 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex gap-5 p-6"
              style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)" }}
              >
                <e.icon size={20} style={{ color: "#C9A84C" }} />
              </div>
              <div>
                <p className="text-xs font-bold mb-1" style={{ color: "#C9A84C" }}>Etapa {e.n}</p>
                <h3 className="font-bold text-white text-lg mb-2" style={{ fontFamily: "var(--font-avenir)" }}>{e.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-avenir)" }}>{e.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
