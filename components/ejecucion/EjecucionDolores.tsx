"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { AlertTriangle } from "lucide-react";

const pains = [
  "El presupuesto inicial fue solo una estimación. Al final pagué mucho más.",
  "Nadie me avisó cuando surgieron problemas. Me enteré cuando ya era tarde.",
  "El programa de obra era irreal desde el principio. Nunca se cumplió.",
  "Tuve que coordinar yo mismo a múltiples contratistas. Eso no era mi trabajo.",
  "La calidad final no fue lo que se especificó. Tuve que aceptar lo que había.",
  "El contratista desapareció cuando las cosas se complicaron.",
];

export default function EjecucionDolores() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#111111" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>
            Lo que escuchamos constantemente
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4 max-w-3xl" style={{ fontFamily: "var(--font-avenir)" }}>
            Lo que los clientes de construcción reportan como sus mayores dolores:
          </h2>
          <div className="h-px w-14" style={{ background: "rgba(255,255,255,0.08)" }} />
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {pains.map((pain, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-start gap-4 p-6"
              style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <AlertTriangle size={18} className="shrink-0 mt-0.5" style={{ color: "#C9A84C" }} />
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-avenir)" }}>
                "{pain}"
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="p-8 max-w-3xl"
          style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)", borderLeft: "3px solid #C9A84C" }}
        >
          <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-avenir)" }}>
            Si uno o más de estos puntos describe una experiencia pasada — o un miedo actual — sigue leyendo.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
