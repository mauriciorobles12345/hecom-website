"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const situaciones = [
  "Quiero abrir una nueva sucursal pero no sé por dónde empezar. ¿Quién hace los planos? ¿Quién tramita los permisos? ¿Quién construye? No tengo tiempo para coordinar todo eso.",
  "Tengo un terreno y quiero desarrollarlo, pero cada vez que hablo con un arquitecto me dice una cosa, y cuando hablo con un contratista me dice otra. Nadie me da una visión completa.",
  "Me preocupa que el costo final sea muy diferente al presupuesto inicial. He escuchado historias de obras que se salen de presupuesto a la mitad.",
  "No quiero convertirme en el administrador de mi propia obra. Tengo un negocio que atender. Necesito que alguien más lleve el proyecto.",
  "Quiero construir pero no sé de construcción. ¿Cómo sé si las decisiones que toman son las correctas para mi proyecto?",
  "Ya contraté a un arquitecto y a un contratista por separado. Cada uno tiene su versión y yo termino mediando entre ellos.",
];

export default function LlaveSituaciones() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#111111" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>¿Te suena familiar?</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 max-w-3xl mx-auto" style={{ fontFamily: "var(--font-avenir)" }}>
            Llave en Mano es para ti si alguna vez pensaste...
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {situaciones.map((s, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 25 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-7 relative"
              style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <span className="block text-5xl leading-none mb-3" style={{ color: "#C9A84C", fontFamily: "var(--font-avenir)" }}>&ldquo;</span>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-avenir)" }}>
                {s}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 15 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-2xl md:text-3xl font-light max-w-3xl mx-auto text-white"
          style={{ fontFamily: "var(--font-avenir)" }}
        >
          Si te identificas con una o más de estas situaciones, Hecom Llave en Mano fue diseñado
          <span className="font-bold" style={{ color: "#C9A84C" }}> exactamente para ti.</span>
        </motion.p>
      </div>
    </section>
  );
}
