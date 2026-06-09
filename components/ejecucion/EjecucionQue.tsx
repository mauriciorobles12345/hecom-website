"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { DollarSign, Calendar, Eye, User } from "lucide-react";

const pillars = [
  { icon: DollarSign, title: "Presupuesto cerrado", desc: "Sabes desde el inicio cuánto vas a pagar" },
  { icon: Calendar,   title: "Programa realista",   desc: "Fechas que se cumplen porque se planean correctamente" },
  { icon: Eye,        title: "Visibilidad total",    desc: "Reportes periódicos. Sin perseguir respuestas." },
  { icon: User,       title: "Un solo responsable",  desc: "Tú hablas con HECOM. HECOM resuelve." },
];

export default function EjecucionQue() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>Qué es</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 max-w-3xl" style={{ fontFamily: "var(--font-avenir)" }}>
            Una solución para cuando el proyecto ya está definido y no hay margen de error
          </h2>
          <div className="h-px w-14 mt-5" style={{ background: "rgba(255,255,255,0.07)" }} />
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
            className="p-8" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>El problema</p>
            <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-avenir)" }}>
              Cuando ya tienes planos, especificaciones y un terreno, el trabajo creativo terminó.
              Lo que sigue es ejecución. Y ahí es donde la mayoría de los proyectos falla.
              No por falta de visión. Por falta de disciplina operativa.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }}
            className="p-8" style={{ background: "#141414", border: "1px solid rgba(201,168,76,0.2)", borderLeft: "3px solid #C9A84C" }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#C9A84C" }}>La solución</p>
            <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-avenir)" }}>
              Hecom Ejecución toma tu proyecto ejecutivo y lo convierte en una realidad construida con
              orden, precisión y control. Asumimos la responsabilidad total de la ejecución:
              personas, recursos, procesos, tiempos y calidad.
            </p>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {pillars.map((p, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 25 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="p-6 text-center group" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300"
                style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}
              >
                <p.icon size={20} style={{ color: "#C9A84C" }} />
              </div>
              <p className="font-bold text-white text-sm mb-2" style={{ fontFamily: "var(--font-avenir)" }}>{p.title}</p>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
