"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function EjecucionDiferencia() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section className="py-32 px-5 md:px-10" style={{ background: "#111111" }} ref={ref}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-light text-white leading-relaxed mb-12"
          style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-avenir)" }}
        >
          Muchos pueden construir un edificio.
        </motion.p>

        {/* Visual pause */}
        <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 0.6, delay: 0.4 }}
          className="h-px w-24 mx-auto mb-12"
          style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)", transformOrigin: "center" }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-white leading-relaxed mb-12"
          style={{ fontFamily: "var(--font-avenir)" }}
        >
          Pocos pueden comprometerse a entregarlo exactamente como lo acordaron.
        </motion.p>

        <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 0.6, delay: 0.8 }}
          className="h-px w-24 mx-auto mb-12"
          style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)", transformOrigin: "center" }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.9 }}
          className="text-2xl md:text-3xl font-semibold mb-10"
          style={{ color: "#C9A84C", fontFamily: "var(--font-avenir)" }}
        >
          Eso es lo que hacemos.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 1.1 }}
          className="pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="font-bold text-white text-lg" style={{ fontFamily: "var(--font-avenir)" }}>HECOM Ejecución</p>
          <p className="text-sm mt-2" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-avenir)" }}>
            La certeza de ejecutar correctamente proyectos donde no hay margen para el error.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
